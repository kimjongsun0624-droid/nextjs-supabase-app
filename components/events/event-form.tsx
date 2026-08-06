"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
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

/**
 * 이벤트 생성/수정 폼 (Client Component)
 *
 * React Hook Form + Zod 검증을 사용한 이벤트 폼입니다.
 */
export function EventForm() {
  const router = useRouter();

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

  // 폼 제출 핸들러
  const onSubmit = async (data: EventFormData) => {
    try {
      // Phase 2: API 호출 대신 console.log + 시뮬레이션
      console.log("이벤트 생성 데이터:", data);

      // 1초 대기 (API 호출 시뮬레이션)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 성공 토스트
      showSuccess("이벤트가 생성되었습니다!");

      // 이벤트 목록으로 이동
      router.push("/events");
    } catch (error) {
      console.error("이벤트 생성 실패:", error);
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="space-y-6 pb-8">
      {/* 헤더 */}
      <div className="flex items-center gap-4">
        <Link href="/events">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">새 이벤트 만들기</h1>
          <p className="text-sm text-muted-foreground">
            새로운 이벤트를 만들고 사람들을 초대하세요
          </p>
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
              onClick={() => router.back()}
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  생성 중...
                </>
              ) : (
                "이벤트 만들기"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
