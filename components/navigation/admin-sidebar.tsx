"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, Users, BarChart3, LogOut } from "lucide-react";

interface MenuItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const menuItems: MenuItem[] = [
  { label: "대시보드", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "이벤트 관리", href: "/admin/events", icon: Calendar },
  { label: "사용자 관리", href: "/admin/users", icon: Users },
  { label: "통계 분석", href: "/admin/stats", icon: BarChart3 },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="flex min-h-screen w-60 flex-col bg-gray-900 text-white">
      {/* 로고 영역 */}
      <div className="flex h-16 items-center justify-center border-b border-gray-800">
        <Link href="/admin/dashboard" className="text-xl font-bold">
          Gather Admin
        </Link>
      </div>

      {/* 메뉴 리스트 */}
      <nav className="flex-1 py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-800 ${
                active ? "border-l-4 border-primary bg-gray-800" : ""
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className={active ? "font-semibold" : ""}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* 로그아웃 버튼 */}
      <div className="border-t border-gray-800 p-4">
        <button
          className="flex w-full items-center gap-3 rounded px-4 py-3 transition-colors hover:bg-gray-800"
          onClick={() => {
            // Phase 3에서 로그아웃 기능 구현
            console.log("로그아웃");
          }}
        >
          <LogOut className="h-5 w-5" />
          <span>로그아웃</span>
        </button>
      </div>
    </aside>
  );
}
