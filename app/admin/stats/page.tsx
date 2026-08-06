import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EventTrendChart } from "@/components/admin/charts/event-trend-chart";
import { EventStatusChart } from "@/components/admin/charts/event-status-chart";
import { UserTrendChart } from "@/components/admin/charts/user-trend-chart";
import { TopEventsChart } from "@/components/admin/charts/top-events-chart";
import { eventTrendData, eventStatusData, userTrendData, topEventsData } from "@/lib/data";

/**
 * 통계 분석 페이지
 *
 * 4개의 차트로 이벤트 및 사용자 통계를 시각화합니다.
 */
export default function AdminStatsPage() {
  return (
    <div className="space-y-8">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-3xl font-bold">통계 분석</h1>
        <p className="text-muted-foreground">이벤트와 사용자 데이터를 시각적으로 분석하세요</p>
      </div>

      {/* 차트 Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* 이벤트 생성 추이 */}
        <Card>
          <CardHeader>
            <CardTitle>이벤트 생성 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <EventTrendChart data={eventTrendData} />
          </CardContent>
        </Card>

        {/* 이벤트 상태 분포 */}
        <Card>
          <CardHeader>
            <CardTitle>이벤트 상태 분포</CardTitle>
          </CardHeader>
          <CardContent>
            <EventStatusChart data={eventStatusData} />
          </CardContent>
        </Card>

        {/* 사용자 가입 추이 */}
        <Card>
          <CardHeader>
            <CardTitle>사용자 가입 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <UserTrendChart data={userTrendData} />
          </CardContent>
        </Card>

        {/* 인기 이벤트 TOP 5 */}
        <Card>
          <CardHeader>
            <CardTitle>인기 이벤트 TOP 5</CardTitle>
          </CardHeader>
          <CardContent>
            <TopEventsChart data={topEventsData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
