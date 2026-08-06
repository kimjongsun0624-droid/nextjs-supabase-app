/**
 * 관리자 대시보드 타입 정의
 *
 * 관리자 페이지에서 사용하는 통계, 차트, 테이블 타입을 정의합니다.
 */

import type { Event, User } from "./models";

/**
 * 대시보드 지표 타입
 *
 * 관리자 대시보드 상단에 표시되는 주요 지표입니다.
 *
 * @property today_events - 오늘 생성된 이벤트 수
 * @property week_events - 이번 주 생성된 이벤트 수
 * @property month_events - 이번 달 생성된 이벤트 수
 * @property total_events - 전체 이벤트 수
 * @property today_users - 오늘 가입한 사용자 수
 * @property week_users - 이번 주 가입한 사용자 수
 * @property total_users - 전체 사용자 수
 * @property avg_participants - 이벤트당 평균 참여자 수
 */
export interface DashboardMetrics {
  today_events: number;
  week_events: number;
  month_events: number;
  total_events: number;
  today_users: number;
  week_users: number;
  total_users: number;
  avg_participants: number;
}

/**
 * 차트 데이터 포인트
 *
 * 시계열 차트에서 사용하는 개별 데이터 포인트입니다.
 *
 * @property date - 날짜 (ISO 8601 형식 또는 'YYYY-MM-DD' 형식)
 * @property value - 해당 날짜의 값 (예: 이벤트 수, 사용자 수)
 */
export interface ChartDataPoint {
  date: string;
  value: number;
}

/**
 * 통계 데이터 타입
 *
 * 대시보드에 표시되는 차트 데이터 모음입니다.
 *
 * @property event_trend - 이벤트 생성 추이 (일별 데이터)
 * @property user_trend - 사용자 가입 추이 (일별 데이터)
 */
export interface EventStats {
  event_trend: ChartDataPoint[];
  user_trend: ChartDataPoint[];
}

/**
 * 이벤트 관리 테이블 행 타입
 *
 * 관리자 이벤트 관리 페이지의 테이블에서 사용하는 확장 타입입니다.
 * 기본 Event 정보에 호스트 이름과 참여자 수를 추가합니다.
 *
 * @property host_name - 이벤트 생성자(호스트) 이름
 * @property participant_count - 참여자 수
 */
export interface EventTableRow extends Event {
  host_name: string;
  participant_count: number;
}

/**
 * 사용자 관리 테이블 행 타입
 *
 * 관리자 사용자 관리 페이지의 테이블에서 사용하는 확장 타입입니다.
 * 기본 User 정보에 이벤트 생성/참여 통계를 추가합니다.
 *
 * @property created_events_count - 생성한 이벤트 수
 * @property participated_events_count - 참여한 이벤트 수
 */
export interface UserTableRow extends User {
  created_events_count: number;
  participated_events_count: number;
}
