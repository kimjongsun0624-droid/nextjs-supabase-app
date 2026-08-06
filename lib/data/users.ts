import type { User } from "@/lib/types/models";

/**
 * 더미 사용자 데이터
 *
 * 호스트 5명 + 참여자 5명 = 총 10명의 더미 사용자
 * 실제 같은 한국 이름과 이메일을 사용합니다.
 */
export const dummyUsers: User[] = [
  // 호스트 (Host) 사용자들
  {
    id: "user-001",
    email: "김민준@gather.com",
    name: "김민준",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=minjun",
    role: "user",
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-002",
    email: "이서연@gather.com",
    name: "이서연",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=seoyeon",
    role: "user",
    created_at: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-003",
    email: "박준서@gather.com",
    name: "박준서",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=junseo",
    role: "user",
    created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-004",
    email: "최지우@gather.com",
    name: "최지우",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=jiwoo",
    role: "user",
    created_at: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-005",
    email: "정수아@gather.com",
    name: "정수아",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=sua",
    role: "user",
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },

  // 참여자 (Participant) 사용자들
  {
    id: "user-006",
    email: "강하윤@gather.com",
    name: "강하윤",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=hayoon",
    role: "user",
    created_at: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-007",
    email: "윤도현@gather.com",
    name: "윤도현",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=dohyun",
    role: "user",
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-008",
    email: "임지민@gather.com",
    name: "임지민",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=jimin",
    role: "user",
    created_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-009",
    email: "한예준@gather.com",
    name: "한예준",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=yejun",
    role: "user",
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "user-010",
    email: "오서준@gather.com",
    name: "오서준",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=seojun",
    role: "user",
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
