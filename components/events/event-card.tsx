import Image from "next/image";
import { Calendar, MapPin, Users } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { EventCardProps } from "@/lib/types/components";
import { cn } from "@/lib/utils";

/**
 * 이벤트 카드 컴포넌트
 *
 * 이벤트 정보를 카드 형태로 표시합니다.
 * default와 compact 두 가지 variant를 지원합니다.
 *
 * @param event - 표시할 이벤트 정보 (호스트 포함)
 * @param onClick - 카드 클릭 시 실행할 콜백 함수
 * @param showStatus - 이벤트 상태 표시 여부 (기본값: true)
 * @param variant - 카드 표시 형태 (기본값: 'default')
 */
export function EventCard({
  event,
  onClick,
  showStatus = true,
  variant = "default",
}: EventCardProps) {
  // 날짜 포맷팅
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  // 상태별 배지 색상
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge variant="default">예정</Badge>;
      case "ongoing":
        return <Badge variant="secondary">진행 중</Badge>;
      case "ended":
        return <Badge variant="outline">종료</Badge>;
      default:
        return null;
    }
  };

  // 호스트 이름 이니셜 추출
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Compact variant
  if (variant === "compact") {
    return (
      <Card
        className={cn("cursor-pointer transition-all hover:shadow-lg", "border-border bg-card")}
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex gap-4">
            {/* 썸네일 */}
            {event.cover_image_url && (
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                <Image
                  src={event.cover_image_url}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* 정보 */}
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="line-clamp-1 font-semibold">{event.title}</h3>
                  {showStatus && getStatusBadge(event.status)}
                </div>
                <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(event.event_date)}
                  </span>
                </div>
              </div>

              {/* 하단 정보 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={event.host.avatar_url || undefined} alt={event.host.name} />
                    <AvatarFallback className="text-xs">
                      {getInitials(event.host.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">{event.host.name}</span>
                </div>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="h-3 w-3" />
                  {event.participant_count}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Default variant
  return (
    <Card
      className={cn(
        "cursor-pointer overflow-hidden transition-all hover:shadow-lg",
        "border-border bg-card"
      )}
      onClick={onClick}
    >
      {/* 커버 이미지 */}
      {event.cover_image_url && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image src={event.cover_image_url} alt={event.title} fill className="object-cover" />
        </div>
      )}

      <CardHeader className="space-y-2">
        {/* 제목과 상태 */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-lg font-semibold">{event.title}</h3>
          {showStatus && getStatusBadge(event.status)}
        </div>

        {/* 설명 */}
        {event.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{event.description}</p>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 날짜 및 장소 */}
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(event.event_date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{event.location}</span>
          </div>
        </div>

        {/* 하단: 호스트 정보 및 참여자 수 */}
        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={event.host.avatar_url || undefined} alt={event.host.name} />
              <AvatarFallback className="text-xs">{getInitials(event.host.name)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{event.host.name}</p>
              <p className="text-xs text-muted-foreground">호스트</p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm font-medium">{event.participant_count}명</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
