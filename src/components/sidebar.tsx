"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Bot,
  PlayCircle,
  BookOpen,
  TrendingUp,
  Calendar,
  BarChart3,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: LayoutDashboard, key: "dashboard" as const },
  { href: "/projects", icon: FolderKanban, key: "projects" as const },
  { href: "/agents", icon: Bot, key: "agents" as const },
  { href: "/agent-runs", icon: PlayCircle, key: "agentRuns" as const },
  { href: "/knowledge", icon: BookOpen, key: "knowledge" as const },
  { href: "/trends", icon: TrendingUp, key: "trends" as const },
  { href: "/calendar", icon: Calendar, key: "calendar" as const },
  { href: "/analytics", icon: BarChart3, key: "analytics" as const },
  { href: "/settings", icon: Settings, key: "settings" as const },
];

export function Sidebar() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card md:flex md:flex-col">
      <div className="flex h-14 items-center border-b border-border px-6">
        <span className="text-sm font-semibold tracking-tight">☀️ Music Factory</span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map(({ href, icon: Icon, key }) => {
          const active =
            href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {t(key)}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-4 text-xs text-muted-foreground">
        Phase 1 · MVP UI
      </div>
    </aside>
  );
}
