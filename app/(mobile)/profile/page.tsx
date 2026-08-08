import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getUserById, getUserHostedEvents, getUserEvents } from "@/lib/data";
import { getInitials } from "@/lib/utils/format";
import { Calendar, Users, LogOut } from "lucide-react";
import { signOut } from "@/app/actions/auth";

/**
 * 프로필 페이지 (Server Component)
 *
 * 현재 사용자의 프로필 정보와 통계를 표시합니다.
 */
export default async function ProfilePage() {
  const currentUserId = "user-001"; // Phase 2: 하드코딩

  // 사용자 정보 조회
  const user = getUserById(currentUserId);

  if (!user) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">사용자를 찾을 수 없습니다.</p>
      </div>
    );
  }

  // 통계 정보
  const hostedEvents = getUserHostedEvents(currentUserId);
  const participatingEvents = getUserEvents(currentUserId);

  return (
    <div className="space-y-6 pb-8">
      {/* 프로필 헤더 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.avatar_url ?? undefined} alt={user.full_name ?? ""} />
              <AvatarFallback className="text-2xl">{getInitials(user.full_name)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{user.full_name}</h1>
              <p className="text-muted-foreground text-sm">{user.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 통계 카드 */}
      <div className="grid grid-cols-2 gap-4">
        {/* 만든 이벤트 수 */}
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-6">
            <Calendar className="text-primary mb-2 h-8 w-8" />
            <p className="text-3xl font-bold">{hostedEvents.length}</p>
            <p className="text-muted-foreground text-sm">만든 이벤트</p>
          </CardContent>
        </Card>

        {/* 참여한 이벤트 수 */}
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-6">
            <Users className="text-primary mb-2 h-8 w-8" />
            <p className="text-3xl font-bold">{participatingEvents.length}</p>
            <p className="text-muted-foreground text-sm">참여한 이벤트</p>
          </CardContent>
        </Card>
      </div>

      {/* 추가 정보 (Phase 3에서 확장 예정) */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <h2 className="font-semibold">계정 정보</h2>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">역할</span>
                <span className="font-medium">{user.role === "admin" ? "관리자" : "사용자"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">가입일</span>
                <span className="font-medium">
                  {new Date(user.created_at).toLocaleDateString("ko-KR")}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 로그아웃 버튼 */}
      <Card>
        <CardContent className="pt-6">
          <form action={signOut}>
            <Button type="submit" variant="destructive" className="w-full" size="lg">
              <LogOut className="mr-2 h-5 w-5" />
              로그아웃
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
