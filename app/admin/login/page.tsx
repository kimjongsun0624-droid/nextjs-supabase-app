"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

/**
 * 로그인 폼 스키마
 */
const loginSchema = z.object({
  email: z.string().email("올바른 이메일을 입력하세요"),
  password: z.string().min(6, "비밀번호는 최소 6자 이상이어야 합니다"),
});

type LoginFormData = z.infer<typeof loginSchema>;

/**
 * 관리자 로그인 페이지
 *
 * Phase 2: 더미 로그인 구현 (실제 인증 없음)
 * 폼 제출 시 /admin/dashboard로 이동
 */
export default function AdminLoginPage() {
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  /**
   * 폼 제출 핸들러
   *
   * Phase 2에서는 실제 인증 없이 대시보드로 이동
   */
  const onSubmit = (data: LoginFormData) => {
    console.log("Admin login:", data);
    // TODO: Phase 3에서 실제 인증 구현
    router.push("/admin/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">관리자 로그인</CardTitle>
          <CardDescription>관리자 계정으로 로그인하여 대시보드에 접근하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* 이메일 필드 */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이메일</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="admin@gather.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 비밀번호 필드 */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>비밀번호</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 제출 버튼 */}
              <Button type="submit" className="w-full">
                로그인
              </Button>
            </form>
          </Form>

          {/* Phase 2 안내 메시지 */}
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Phase 2: 더미 로그인 (어떤 값이든 입력 가능)
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
