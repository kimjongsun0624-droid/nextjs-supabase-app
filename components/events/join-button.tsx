"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { showSuccess } from "@/lib/utils/toast";

interface JoinButtonProps {
  eventId: string;
  eventTitle: string;
}

/**
 * 이벤트 참여 버튼 (Client Component)
 *
 * 이벤트 참여 액션을 처리하고 성공 시 이벤트 상세 페이지로 이동합니다.
 */
export function JoinButton({ eventId, eventTitle }: JoinButtonProps) {
  const router = useRouter();
  const [isJoining, setIsJoining] = useState(false);

  /**
   * 이벤트 참여 처리
   */
  const handleJoin = async () => {
    try {
      setIsJoining(true);

      // API 호출 시뮬레이션 (Phase 2: 더미 데이터)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 성공 토스트
      showSuccess(`"${eventTitle}" 이벤트에 참여했습니다!`);

      // 이벤트 상세 페이지로 이동
      router.push(`/events/${eventId}`);
    } catch (error) {
      console.error("Failed to join event:", error);
      setIsJoining(false);
    }
  };

  return (
    <Button
      onClick={handleJoin}
      disabled={isJoining}
      className="w-full"
      size="lg"
      aria-label={`${eventTitle} 이벤트에 참여하기`}
    >
      {isJoining ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          참여 중...
        </>
      ) : (
        "참여하기"
      )}
    </Button>
  );
}
