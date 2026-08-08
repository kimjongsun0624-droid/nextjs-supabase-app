/**
 * 이벤트 관련 Server Actions
 *
 * Next.js 15.5.3 Server Actions 패턴을 사용한 이벤트 CRUD 작업입니다.
 */

"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { eventFormSchema } from "@/lib/schemas/event";
import { generateUniqueInviteCode } from "@/lib/utils/invite-code";
import type { ActionResult } from "@/lib/types/forms";

/**
 * 이벤트 생성 Server Action
 *
 * 새로운 이벤트를 생성하고 주최자를 자동으로 참여자로 추가합니다.
 *
 * @param prevState - 이전 상태 (useActionState에서 사용)
 * @param formData - 폼 데이터 (title, description, location, event_date, cover_image_url)
 * @returns Promise<ActionResult<{ id: string; invite_code: string }>> - 생성된 이벤트 정보
 *
 * @example
 * ```typescript
 * const [state, formAction] = useActionState(createEventAction, {
 *   success: false,
 *   message: ''
 * });
 *
 * <form action={formAction}>
 *   <input name="title" />
 *   <input name="location" />
 *   <input name="event_date" type="datetime-local" />
 *   <button type="submit">생성</button>
 * </form>
 * ```
 */
export async function createEventAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult<{ id: string; invite_code: string }>> {
  try {
    // A. Supabase 클라이언트 생성 (함수 내부에서 매번 새로 생성)
    const supabase = await createClient();

    // B. 인증 확인
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    console.log("인증 상태 확인:", {
      hasUser: !!user,
      userId: user?.id,
      authError: authError?.message,
    });

    if (authError || !user) {
      console.error("인증 실패:", authError);
      return {
        success: false,
        message: "로그인이 필요합니다.",
      };
    }

    // C. 서버 사이드 스키마 검증 (이중 검증)
    const validatedFields = eventFormSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description") || "",
      location: formData.get("location"),
      event_date: formData.get("event_date"),
      cover_image_url: formData.get("cover_image_url") || "",
    });

    if (!validatedFields.success) {
      return {
        success: false,
        message: "입력된 정보를 확인해주세요.",
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    // D. 초대 코드 생성 (중복 체크 포함)
    const invite_code = await generateUniqueInviteCode(supabase);

    // E. 이벤트 생성
    console.log("이벤트 생성 시도:", {
      user_id: user.id,
      invite_code,
      validated_data: validatedFields.data,
    });

    const { data: event, error: insertError } = await supabase
      .from("events")
      .insert({
        ...validatedFields.data,
        invite_code,
        created_by: user.id,
        status: "upcoming",
      })
      .select()
      .single();

    if (insertError || !event) {
      console.error("이벤트 생성 실패:", {
        error: insertError,
        code: insertError?.code,
        message: insertError?.message,
        details: insertError?.details,
        hint: insertError?.hint,
      });
      return {
        success: false,
        message: `이벤트 생성에 실패했습니다: ${insertError?.message || "알 수 없는 오류"}`,
      };
    }

    // F. 주최자를 참여자로 자동 추가 (role: 'host')
    const { error: participantError } = await supabase.from("event_participants").insert({
      event_id: event.id,
      user_id: user.id,
      role: "host",
    });

    if (participantError) {
      console.error("주최자 참여자 추가 실패:", participantError);
      // 이벤트는 생성되었지만 참여자 추가 실패
      // 이 경우에도 성공으로 처리하되 경고 메시지 추가
      return {
        success: true,
        message: "이벤트가 생성되었지만 참여자 정보 추가에 문제가 발생했습니다.",
        data: {
          id: event.id,
          invite_code: event.invite_code,
        },
      };
    }

    // G. 캐시 무효화
    revalidatePath("/events");

    return {
      success: true,
      message: "이벤트가 성공적으로 생성되었습니다.",
      data: {
        id: event.id,
        invite_code: event.invite_code,
      },
    };
  } catch (error) {
    console.error("이벤트 생성 중 예외 발생:", error);
    return {
      success: false,
      message: "이벤트 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
    };
  }
}

/**
 * 이벤트 수정 Server Action
 *
 * 기존 이벤트의 정보를 수정합니다. 주최자만 수정할 수 있습니다.
 *
 * @param eventId - 수정할 이벤트 ID
 * @param prevState - 이전 상태 (useActionState에서 사용)
 * @param formData - 수정할 폼 데이터
 * @returns Promise<ActionResult<{ id: string }>> - 수정된 이벤트 ID
 *
 * @example
 * ```typescript
 * const [state, formAction] = useActionState(
 *   updateEventAction.bind(null, eventId),
 *   { success: false, message: '' }
 * );
 *
 * <form action={formAction}>
 *   <input name="title" />
 *   <button type="submit">수정</button>
 * </form>
 * ```
 */
export async function updateEventAction(
  eventId: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    // A. Supabase 클라이언트 생성
    const supabase = await createClient();

    // B. 인증 확인
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    console.log("인증 상태 확인:", {
      hasUser: !!user,
      userId: user?.id,
      authError: authError?.message,
    });

    if (authError || !user) {
      console.error("인증 실패:", authError);
      return {
        success: false,
        message: "로그인이 필요합니다.",
      };
    }

    // C. 서버 사이드 스키마 검증
    const validatedFields = eventFormSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description") || "",
      location: formData.get("location"),
      event_date: formData.get("event_date"),
      cover_image_url: formData.get("cover_image_url") || "",
    });

    if (!validatedFields.success) {
      return {
        success: false,
        message: "입력된 정보를 확인해주세요.",
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    // D. 이벤트 존재 여부 및 소유권 확인
    const { data: existingEvent, error: fetchError } = await supabase
      .from("events")
      .select("id, created_by")
      .eq("id", eventId)
      .single();

    if (fetchError || !existingEvent) {
      console.error("이벤트 조회 실패:", fetchError);
      return {
        success: false,
        message: "이벤트를 찾을 수 없습니다.",
      };
    }

    // E. 소유권 검증 (주최자만 수정 가능)
    if (existingEvent.created_by !== user.id) {
      console.error("권한 없음:", {
        eventCreatedBy: existingEvent.created_by,
        currentUserId: user.id,
      });
      return {
        success: false,
        message: "이벤트를 수정할 권한이 없습니다.",
      };
    }

    // F. 이벤트 업데이트
    console.log("이벤트 수정 시도:", {
      eventId,
      userId: user.id,
      validatedData: validatedFields.data,
    });

    const { data: updatedEvent, error: updateError } = await supabase
      .from("events")
      .update({
        ...validatedFields.data,
        updated_at: new Date().toISOString(),
      })
      .eq("id", eventId)
      .select()
      .single();

    if (updateError || !updatedEvent) {
      console.error("이벤트 수정 실패:", {
        error: updateError,
        code: updateError?.code,
        message: updateError?.message,
      });
      return {
        success: false,
        message: `이벤트 수정에 실패했습니다: ${updateError?.message || "알 수 없는 오류"}`,
      };
    }

    // G. 캐시 무효화
    revalidatePath("/events");
    revalidatePath(`/events/${eventId}`);

    return {
      success: true,
      message: "이벤트가 성공적으로 수정되었습니다.",
      data: {
        id: updatedEvent.id,
      },
    };
  } catch (error) {
    console.error("이벤트 수정 중 예외 발생:", error);
    return {
      success: false,
      message: "이벤트 수정 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
    };
  }
}

/**
 * 이벤트 삭제 Server Action
 *
 * 기존 이벤트를 삭제합니다. 주최자만 삭제할 수 있습니다.
 * CASCADE 설정으로 연관된 참여자 정보도 자동으로 삭제됩니다.
 *
 * @param eventId - 삭제할 이벤트 ID
 * @returns Promise<ActionResult> - 삭제 결과
 *
 * @example
 * ```typescript
 * const result = await deleteEventAction(eventId);
 * if (result.success) {
 *   router.push('/events');
 * }
 * ```
 */
export async function deleteEventAction(eventId: string): Promise<ActionResult> {
  try {
    // A. Supabase 클라이언트 생성
    const supabase = await createClient();

    // B. 인증 확인
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    console.log("인증 상태 확인:", {
      hasUser: !!user,
      userId: user?.id,
      authError: authError?.message,
    });

    if (authError || !user) {
      console.error("인증 실패:", authError);
      return {
        success: false,
        message: "로그인이 필요합니다.",
      };
    }

    // C. 이벤트 존재 여부 및 소유권 확인
    const { data: existingEvent, error: fetchError } = await supabase
      .from("events")
      .select("id, created_by, title")
      .eq("id", eventId)
      .single();

    if (fetchError || !existingEvent) {
      console.error("이벤트 조회 실패:", fetchError);
      return {
        success: false,
        message: "이벤트를 찾을 수 없습니다.",
      };
    }

    // D. 소유권 검증 (주최자만 삭제 가능)
    if (existingEvent.created_by !== user.id) {
      console.error("권한 없음:", {
        eventCreatedBy: existingEvent.created_by,
        currentUserId: user.id,
      });
      return {
        success: false,
        message: "이벤트를 삭제할 권한이 없습니다.",
      };
    }

    // E. 이벤트 삭제 (CASCADE로 참여자도 자동 삭제)
    console.log("이벤트 삭제 시도:", {
      eventId,
      userId: user.id,
      eventTitle: existingEvent.title,
    });

    const { error: deleteError } = await supabase.from("events").delete().eq("id", eventId);

    if (deleteError) {
      console.error("이벤트 삭제 실패:", {
        error: deleteError,
        code: deleteError?.code,
        message: deleteError?.message,
      });
      return {
        success: false,
        message: `이벤트 삭제에 실패했습니다: ${deleteError?.message || "알 수 없는 오류"}`,
      };
    }

    // F. 캐시 무효화
    revalidatePath("/events");
    revalidatePath(`/events/${eventId}`); // 삭제된 이벤트 상세 페이지 캐시 무효화

    return {
      success: true,
      message: "이벤트가 성공적으로 삭제되었습니다.",
    };
  } catch (error) {
    console.error("이벤트 삭제 중 예외 발생:", error);
    return {
      success: false,
      message: "이벤트 삭제 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
    };
  }
}
