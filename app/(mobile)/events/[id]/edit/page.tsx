"use client";

import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { eventFormSchema, type EventFormData } from "@/lib/schemas/event";
import { showSuccess } from "@/lib/utils/toast";
import { getEventById } from "@/lib/data";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

/**
 * 이벤트 수정 페이지 (Client Component)
 *
 * 기존 이벤트 데이터를 로드하여 수정할 수 있는 폼입니다.
 */
export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [isLoading, setIsLoading] = useState(true);

  // React Hook Form 초기화
  const form = useForm<EventFormData>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      location: "",
      event_date: "",
      cover_image_url: "",
    },
  });

  // 기존 데이터 로드
  useEffect(() => {
    const loadEventData = () => {
      const event = getEventById(id);

      if (!event) {
        // 이벤트를 찾을 수 없는 경우
        router.push("/events");
        return;
      }

      // 폼에 기존 데이터 설정
      form.reset({
        title: event.title,
        description: event.description || "",
        location: event.location,
        // ISO 문자열을 datetime-local 형식으로 변환
        event_date: new Date(event.event_date).toISOString().slice(0, 16),
        cover_image_url: event.cover_image_url || "",
      });

      setIsLoading(false);
    };

    loadEventData();
  }, [id, form, router]);

  // 폼 제출 핸들러
  const onSubmit = async (data: EventFormData) => {
    try {
      // Phase 2: API 호출 대신 console.log + 시뮬레이션
      console.log("이벤트 수정 데이터:", { id, ...data });

      // 1초 대기 (API 호출 시뮬레이션)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 성공 토스트
      showSuccess("이벤트가 수정되었습니다!");

      // 이벤트 상세 페이지로 이동
      router.push(`/events/${id}`);
    } catch (error) {
      console.error("이벤트 수정 실패:", error);
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  // 로딩 중
  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* 헤더 */}
      <div className="flex items-center gap-4">
        <Link href={`/events/${id}`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">이벤트 수정</h1>
          <p className="text-sm text-muted-foreground">이벤트 정보를 수정하세요</p>
        </div>
      </div>

      {/* 폼 */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* 제목 */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>이벤트 제목 *</FormLabel>
                <FormControl>
                  <Input placeholder="예: 개발자 모임" {...field} disabled={isSubmitting} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 설명 */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>설명</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="이벤트에 대한 설명을 입력하세요"
                    className="min-h-[120px] resize-none"
                    {...field}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 장소 */}
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>장소 *</FormLabel>
                <FormControl>
                  <Input placeholder="예: 강남역 스타벅스" {...field} disabled={isSubmitting} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 날짜 및 시간 */}
          <FormField
            control={form.control}
            name="event_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>날짜 및 시간 *</FormLabel>
                <FormControl>
                  <Input type="datetime-local" {...field} disabled={isSubmitting} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 커버 이미지 URL */}
          <FormField
            control={form.control}
            name="cover_image_url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>커버 이미지 URL</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    {...field}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 제출 버튼 */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => router.push(`/events/${id}`)}
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  수정 중...
                </>
              ) : (
                "수정 완료"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
