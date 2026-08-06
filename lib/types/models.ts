/**
 * 도메인 모델 타입 정의
 *
 * Gather 플랫폼의 핵심 데이터 모델을 정의합니다.
 * Phase 2에서 사용할 임시 타입이며, Phase 3에서 Supabase 스키마로 교체될 예정입니다.
 */

/**
 * 사용자 데이터 모델
 *
 * 플랫폼 사용자의 기본 정보를 나타냅니다.
 *
 * @property id - 사용자 고유 식별자 (UUID)
 * @property email - 사용자 이메일 주소
 * @property name - 사용자 이름
 * @property avatar_url - 프로필 이미지 URL (없을 수 있음)
 * @property role - 사용자 권한 ('user' | 'admin')
 * @property created_at - 계정 생성 일시 (ISO 8601 형식)
 * @property updated_at - 정보 수정 일시 (ISO 8601 형식)
 */
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  role: "user" | "admin";
  created_at: string;
  updated_at: string;
}

/**
 * 이벤트 데이터 모델
 *
 * 사용자가 생성하는 모임/행사 정보를 나타냅니다.
 *
 * @property id - 이벤트 고유 식별자 (UUID)
 * @property title - 이벤트 제목
 * @property description - 이벤트 설명 (없을 수 있음)
 * @property location - 이벤트 장소
 * @property event_date - 이벤트 일시 (ISO 8601 형식)
 * @property cover_image_url - 커버 이미지 URL (없을 수 있음)
 * @property invite_code - 초대 코드 (고유, 자동 생성)
 * @property status - 이벤트 상태 ('upcoming' | 'ongoing' | 'ended')
 * @property created_by - 이벤트 생성자 ID (User.id 참조)
 * @property created_at - 이벤트 생성 일시 (ISO 8601 형식)
 * @property updated_at - 이벤트 수정 일시 (ISO 8601 형식)
 */
export interface Event {
  id: string;
  title: string;
  description: string | null;
  location: string;
  event_date: string;
  cover_image_url: string | null;
  invite_code: string;
  status: "upcoming" | "ongoing" | "ended";
  created_by: string;
  created_at: string;
  updated_at: string;
}

/**
 * 이벤트 참여자 관계 모델
 *
 * 사용자와 이벤트 간의 참여 관계를 나타냅니다.
 *
 * @property id - 참여 관계 고유 식별자 (UUID)
 * @property event_id - 이벤트 ID (Event.id 참조)
 * @property user_id - 사용자 ID (User.id 참조)
 * @property role - 참여자 역할 ('host' | 'participant')
 * @property joined_at - 참여 일시 (ISO 8601 형식)
 */
export interface EventParticipant {
  id: string;
  event_id: string;
  user_id: string;
  role: "host" | "participant";
  joined_at: string;
}

/**
 * 호스트 정보를 포함한 이벤트 모델
 *
 * 이벤트 목록 표시 시 사용하는 확장 타입입니다.
 *
 * @property host - 이벤트 생성자 정보 (id, name, avatar_url만 포함)
 * @property participant_count - 참여자 수
 */
export interface EventWithHost extends Event {
  host: Pick<User, "id" | "name" | "avatar_url">;
  participant_count: number;
}

/**
 * 사용자 정보를 포함한 참여자 모델
 *
 * 참여자 목록 표시 시 사용하는 확장 타입입니다.
 *
 * @property user - 참여자 사용자 정보 (id, name, avatar_url만 포함)
 */
export interface ParticipantWithUser extends EventParticipant {
  user: Pick<User, "id" | "name" | "avatar_url">;
}

/**
 * 이벤트 상세 정보 모델
 *
 * 이벤트 상세 페이지에서 사용하는 완전한 타입입니다.
 * 호스트 정보와 전체 참여자 목록을 포함합니다.
 *
 * @property participants - 참여자 목록 (사용자 정보 포함)
 */
export interface EventDetail extends EventWithHost {
  participants: ParticipantWithUser[];
}
