"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Calendar, MapPin, Users, Edit, Share2, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShareDialog } from "@/components/events/share-dialog";
import { DeleteDialog } from "@/components/events/delete-dialog";
import { getEventDetail, isUserHost } from "@/lib/data";
import { formatDate, getInitials } from "@/lib/utils/format";
import { showSuccess } from "@/lib/utils/toast";

/**
 * 이벤트 상세 페이지 (Client Component)
 *
 * 이벤트의 모든 정보를 표시하고, 호스트인 경우 수정/공유/삭제 버튼을 제공합니다.
 * Dialog 통합을 위해 Client Component로 변환되었습니다.
 */
export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const currentUserId = "user-001"; // Phase 2: 하드코딩

  // 상태 관리
  const [isLoading, setIsLoading] = useState(true);
  const [event, setEvent] = useState<ReturnType<typeof getEventDetail>>(undefined);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // 이벤트 데이터 로드
  useEffect(() => {
    const loadEvent = () => {
      const eventData = getEventDetail(id);
      if (!eventData) {
        router.push("/events");
        return;
      }
      setEvent(eventData);
      setIsLoading(false);
    };

    loadEvent();
  }, [id, router]);

  // 삭제 핸들러
  const handleDelete = async () => {
    try {
      setIsDeleting(true);

      // Phase 2: API 호출 대신 console.log + 시뮬레이션
      console.log("이벤트 삭제:", id);

      // 1초 대기 (API 호출 시뮬레이션)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 성공 토스트
      showSuccess("이벤트가 삭제되었습니다!");

      // Dialog 닫기
      setDeleteDialogOpen(false);

      // 이벤트 목록으로 이동
      router.push("/events");
    } catch (error) {
      console.error("이벤트 삭제 실패:", error);
      setIsDeleting(false);
    }
  };

  // 로딩 중
  if (isLoading || !event) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="text-muted-foreground h-8 w-8 animate-spin" />
      </div>
    );
  }

  // 현재 사용자가 호스트인지 확인
  const isHost = isUserHost(currentUserId, id);

  // 상태별 배지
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

  return (
    <div className="space-y-6 pb-8">
      {/* 커버 이미지 */}
      {event.cover_image_url && (
        <div className="relative h-64 w-full overflow-hidden rounded-lg">
          <Image
            src={event.cover_image_url}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* 제목 및 상태 */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-3xl font-bold">{event.title}</h1>
          {getStatusBadge(event.status)}
        </div>
        {event.description && <p className="text-muted-foreground">{event.description}</p>}
      </div>

      {/* 호스트만 보이는 액션 버튼 */}
      {isHost && (
        <div className="flex gap-2">
          <Link href={`/events/${id}/edit`} className="flex-1">
            <Button variant="outline" className="w-full">
              <Edit className="mr-2 h-4 w-4" />
              수정
            </Button>
          </Link>
          <Button variant="outline" onClick={() => setShareDialogOpen(true)}>
            <Share2 className="mr-2 h-4 w-4" />
            공유
          </Button>
          <Button variant="outline" onClick={() => setDeleteDialogOpen(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            삭제
          </Button>
        </div>
      )}

      {/* 이벤트 정보 카드 */}
      <Card>
        <CardContent className="space-y-4 pt-6">
          <div className="flex items-start gap-3">
            <Calendar className="text-muted-foreground mt-0.5 h-5 w-5" />
            <div>
              <p className="text-muted-foreground text-sm">날짜 및 시간</p>
              <p className="font-medium">{formatDate(event.event_date)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="text-muted-foreground mt-0.5 h-5 w-5" />
            <div>
              <p className="text-muted-foreground text-sm">장소</p>
              <p className="font-medium">{event.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Users className="text-muted-foreground mt-0.5 h-5 w-5" />
            <div>
              <p className="text-muted-foreground text-sm">참여자</p>
              <p className="font-medium">{event.participant_count}명 참여</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 초대 코드 카드 */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">초대 코드</p>
            <div className="flex items-center gap-2">
              <code className="bg-muted flex-1 rounded-md px-3 py-2 font-mono text-sm">
                {event.invite_code}
              </code>
            </div>
            <p className="text-muted-foreground text-xs">이 코드로 다른 사람을 초대할 수 있어요</p>
          </div>
        </CardContent>
      </Card>

      {/* 참여자 목록 */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h2 className="font-semibold">참여자 목록</h2>
            <div className="space-y-3">
              {event.participants.map((participant) => (
                <div key={participant.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={participant.user.avatar_url ?? undefined}
                        alt={participant.user.full_name ?? ""}
                      />
                      <AvatarFallback>{getInitials(participant.user.full_name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{participant.user.full_name}</p>
                    </div>
                  </div>
                  {participant.role === "host" && <Badge variant="secondary">호스트</Badge>}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 공유 Dialog */}
      <ShareDialog
        open={shareDialogOpen}
        onOpenChange={setShareDialogOpen}
        inviteCode={event.invite_code}
        eventTitle={event.title}
      />

      {/* 삭제 확인 Dialog */}
      <DeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
        eventTitle={event.title}
        isDeleting={isDeleting}
      />
    </div>
  );
}
