import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, Link as LinkIcon, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-4xl space-y-12 text-center">
        {/* 헤더 */}
        <div className="space-y-4">
          <h1 className="from-primary to-primary/60 bg-gradient-to-r bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            Gather
          </h1>
          <p className="text-muted-foreground text-xl md:text-2xl">
            초대 링크 하나로 모든 것을 해결하는 일회성 이벤트 관리 플랫폼
          </p>
        </div>

        {/* 주요 기능 3가지 */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="bg-card text-card-foreground space-y-3 rounded-lg border p-6 shadow-sm">
            <Calendar className="text-primary mx-auto h-10 w-10" />
            <h3 className="text-lg font-semibold">간편한 이벤트 생성</h3>
            <p className="text-muted-foreground text-sm">
              제목, 날짜, 장소만 입력하면 즉시 이벤트 생성
            </p>
          </div>

          <div className="bg-card text-card-foreground space-y-3 rounded-lg border p-6 shadow-sm">
            <LinkIcon className="text-primary mx-auto h-10 w-10" />
            <h3 className="text-lg font-semibold">원클릭 초대 시스템</h3>
            <p className="text-muted-foreground text-sm">
              자동 생성된 초대 링크를 카카오톡으로 간편 공유
            </p>
          </div>

          <div className="bg-card text-card-foreground space-y-3 rounded-lg border p-6 shadow-sm">
            <Users className="text-primary mx-auto h-10 w-10" />
            <h3 className="text-lg font-semibold">실시간 참여자 관리</h3>
            <p className="text-muted-foreground text-sm">참여자 목록 자동 업데이트로 현황 파악</p>
          </div>
        </div>

        {/* CTA 버튼 */}
        <div className="pt-8">
          <Link href="/auth/login">
            <Button size="lg" className="px-8 py-6 text-lg">
              Google로 시작하기
            </Button>
          </Link>
        </div>

        {/* 부가 정보 */}
        <p className="text-muted-foreground pt-8 text-sm">
          5-30명 규모의 소규모 이벤트에 최적화된 플랫폼
        </p>
      </div>
    </main>
  );
}
