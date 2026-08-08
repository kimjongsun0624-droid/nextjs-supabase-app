import Link from "next/link";
import { Calendar, Users, Activity, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { EventCard } from "@/components/events/event-card";
import { dashboardMetrics, getAllEventsWithHost } from "@/lib/data";
import { dummyUsers } from "@/lib/data/users";
import { getInitials } from "@/lib/utils/format";

/**
 * 관리자 대시보드 페이지
 *
 * 주요 지표, 최근 이벤트, 최근 가입 사용자를 표시합니다.
 */
export default function AdminDashboardPage() {
  // 최근 이벤트 3개 (호스트 정보 포함)
  const allEventsWithHost = getAllEventsWithHost();
  const recentEvents = allEventsWithHost
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 3);

  // 최근 가입 사용자 3명
  const recentUsers = [...dummyUsers]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-3xl font-bold">대시보드</h1>
        <p className="text-muted-foreground">관리자 주요 지표와 최근 활동을 확인하세요</p>
      </div>

      {/* KPI 카드 Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="총 이벤트"
          value={dashboardMetrics.total_events}
          icon={Calendar}
          unit="개"
          change={12}
        />
        <StatCard
          title="총 사용자"
          value={dashboardMetrics.total_users}
          icon={Users}
          unit="명"
          change={8}
        />
        <StatCard title="진행 중 이벤트" value={5} icon={Activity} unit="개" change={-5} />
        <StatCard
          title="이번 달 신규"
          value={dashboardMetrics.month_events}
          icon={TrendingUp}
          unit="개"
          change={15}
        />
      </div>

      {/* 하단 Grid: 최근 이벤트 + 최근 가입 사용자 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 최근 이벤트 섹션 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>최근 이벤트</CardTitle>
            <Link href="/admin/events">
              <Button variant="ghost" size="sm">
                모두 보기
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentEvents.length > 0 ? (
              recentEvents.map((event) => (
                <EventCard key={event.id} event={event} variant="compact" showStatus />
              ))
            ) : (
              <p className="text-muted-foreground text-sm">최근 이벤트가 없습니다.</p>
            )}
          </CardContent>
        </Card>

        {/* 최근 가입 사용자 섹션 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>최근 가입 사용자</CardTitle>
            <Link href="/admin/users">
              <Button variant="ghost" size="sm">
                모두 보기
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentUsers.length > 0 ? (
              recentUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={user.avatar_url ?? undefined} alt={user.full_name ?? ""} />
                    <AvatarFallback>{getInitials(user.full_name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{user.full_name}</p>
                    <p className="text-muted-foreground text-xs">{user.email}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">최근 가입한 사용자가 없습니다.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
