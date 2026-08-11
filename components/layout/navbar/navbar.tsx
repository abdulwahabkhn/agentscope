"use client";

import Link from "next/link";
import { Bell, Plus } from "lucide-react";
import { usePathname } from "next/navigation";

import {
  mainNavigation,
  settingsNavigation,
} from "@/config/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const navigationItems = [...mainNavigation, settingsNavigation];
  const currentItem = navigationItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  return (
    <header className="h-16 shrink-0 border-b border-slate-200 bg-white">
      <div className="grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-4">
        <div className="hidden text-sm text-slate-600 lg:block">
          Workspace / {currentItem?.label ?? "Dashboard"}
        </div>

        <div className="w-full max-w-xl justify-self-center">
          <label
            className="sr-only"
            htmlFor="global-search"
          >
            Global search coming soon
          </label>

          <input
            id="global-search"
            type="search"
            disabled
            placeholder="Global search coming soon"
            className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 disabled:opacity-100"
          />
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/alerts"
            aria-label="View alerts"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
          >
            <Bell aria-hidden="true" size={17} />
          </Link>

          <Link
            href="/evaluations"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Plus aria-hidden="true" size={17} />
            <span className="hidden sm:inline">New Evaluation</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
