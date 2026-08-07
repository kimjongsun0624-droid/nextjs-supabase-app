"use client";

import { useMemo, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getEventTableRows } from "@/lib/data";
import { formatDateShort } from "@/lib/utils/format";
import type { EventTableRow } from "@/lib/types/admin";

/**
 * 이벤트 관리 페이지
 *
 * 이벤트 목록을 테이블로 표시하고, 검색, 필터링, 삭제 기능을 제공합니다.
 */
export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventTableRow[]>(getEventTableRows());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "upcoming" | "ongoing" | "ended">("all");

  /**
   * 필터링된 이벤트 목록
   */
  const filteredEvents = useMemo(() => {
    return events
      .filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.invite_code.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter((event) => statusFilter === "all" || event.status === statusFilter);
  }, [events, searchQuery, statusFilter]);

  /**
   * 이벤트 삭제 핸들러
   */
  const handleDelete = (eventId: string, eventTitle: string) => {
    if (confirm(`"${eventTitle}" 이벤트를 삭제하시겠습니까?`)) {
      setEvents((prev) => prev.filter((event) => event.id !== eventId));
    }
  };

  /**
   * 상태별 Badge 컴포넌트 반환
   */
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
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-3xl font-bold">이벤트 관리</h1>
        <p className="text-muted-foreground">모든 이벤트를 관리하고 모니터링하세요</p>
      </div>

      {/* 필터 툴바 */}
      <Card>
        <CardHeader>
          <CardTitle>필터</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row">
          {/* 검색 입력 */}
          <div className="relative flex-1">
            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <Input
              placeholder="제목 또는 초대 코드로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* 상태 필터 */}
          <Select
            value={statusFilter}
            onValueChange={(value) =>
              setStatusFilter(value as "all" | "upcoming" | "ongoing" | "ended")
            }
          >
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="상태 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="upcoming">예정</SelectItem>
              <SelectItem value="ongoing">진행 중</SelectItem>
              <SelectItem value="ended">종료</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* 이벤트 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>
            이벤트 목록 ({filteredEvents.length}/{events.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>제목</TableHead>
                  <TableHead>초대 코드</TableHead>
                  <TableHead>날짜</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>호스트</TableHead>
                  <TableHead>참여자</TableHead>
                  <TableHead className="text-right">액션</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.length > 0 ? (
                  filteredEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">{event.title}</TableCell>
                      <TableCell>
                        <code className="bg-muted rounded px-2 py-1 text-sm">
                          {event.invite_code}
                        </code>
                      </TableCell>
                      <TableCell>{formatDateShort(event.event_date)}</TableCell>
                      <TableCell>{getStatusBadge(event.status)}</TableCell>
                      <TableCell>{event.host_name}</TableCell>
                      <TableCell>{event.participant_count}명</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(event.id, event.title)}
                        >
                          <Trash2 className="text-destructive h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-muted-foreground h-24 text-center">
                      검색 결과가 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
