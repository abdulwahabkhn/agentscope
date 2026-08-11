import {
  Activity,
  Bell,
  Bot,
  ClipboardCheck,
  Database,
  LayoutDashboard,
  Settings,
  Waypoints,
} from "lucide-react";

import type { NavigationItem } from "@/types/navigation";

export const mainNavigation: NavigationItem[] = [
  {
    label: "Overview",
    href: "/overview",
    icon: LayoutDashboard,
  },
  {
    label: "Runs",
    href: "/runs",
    icon: Activity,
    badge: "12",
  },
  {
    label: "Agents",
    href: "/agents",
    icon: Bot,
  },
  {
    label: "Evaluations",
    href: "/evaluations",
    icon: ClipboardCheck,
  },
  {
    label: "Traces",
    href: "/traces",
    icon: Waypoints,
  },
  {
    label: "Datasets",
    href: "/datasets",
    icon: Database,
  },
  {
    label: "Alerts",
    href: "/alerts",
    icon: Bell,
  },
];

export const settingsNavigation: NavigationItem = {
  label: "Settings",
  href: "/settings",
  icon: Settings,
};
