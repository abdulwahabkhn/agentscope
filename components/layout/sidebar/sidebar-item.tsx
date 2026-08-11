"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavigationItem } from "@/types/navigation";

type SidebarItemProps = {
  item: NavigationItem;
};

export default function SidebarItem({
  item,
}: SidebarItemProps) {
  const pathname = usePathname();
  const Icon = item.icon;

  const isActive =
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`);

  return (
    <Link
      href={item.href}
      aria-label={item.label}
      aria-current={isActive ? "page" : undefined}
      className={`flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium transition-colors sm:justify-start sm:px-3 ${
        isActive
          ? "bg-blue-50 text-blue-600"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
      }`}
    >
      <Icon
        aria-hidden="true"
        size={18}
        strokeWidth={1.8}
      />

      <span className="hidden flex-1 sm:inline">{item.label}</span>

      {item.badge && (
        <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 sm:inline">
          {item.badge}
        </span>
      )}
    </Link>
  );
}
