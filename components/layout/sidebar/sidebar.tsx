"use client";

import Link from "next/link";
import { ChartNoAxesCombined } from "lucide-react";

import {
  mainNavigation,
  settingsNavigation,
} from "@/config/navigation";

import SidebarItem from "./sidebar-item";

export default function Sidebar() {
  return (
    <aside className="flex h-dvh w-16 shrink-0 flex-col border-r border-slate-200 bg-white p-2 sm:w-60 sm:p-4">
      <Link
        href="/overview"
        aria-label="AgentScope overview"
        className="mb-8 flex items-center justify-center gap-3 px-2 sm:justify-start"
      >
        <span className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          <ChartNoAxesCombined
            aria-hidden="true"
            size={20}
          />
        </span>

        <span className="hidden text-xl font-bold tracking-tight text-slate-950 sm:inline">
          AgentScope
        </span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="flex flex-col gap-1"
      >
        {mainNavigation.map((item) => (
          <SidebarItem
            key={item.href}
            item={item}
          />
        ))}
      </nav>

      <div className="mt-auto">
        <div className="border-t border-slate-200 pt-4">
          <SidebarItem item={settingsNavigation} />
        </div>

        <section
          aria-label="Workspace usage"
          className="mt-4 hidden rounded-xl border border-slate-200 p-4 sm:block"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">
              Workspace usage
            </span>

            <span className="text-slate-500">68%</span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[68%] rounded-full bg-emerald-500" />
          </div>

          <p className="mt-2 text-xs text-slate-500">
            137K / 200K runs
          </p>
        </section>

        <div className="mt-4 hidden items-center gap-3 border-t border-slate-200 pt-4 sm:flex">
          <div className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
            AW
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-900">
              Abdul Wahab
            </p>

            <p className="truncate text-xs text-slate-500">
              Frontend Developer
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
