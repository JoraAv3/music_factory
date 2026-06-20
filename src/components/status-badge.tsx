"use client";

import { useTranslations } from "next-intl";
import { getStatusClass } from "@/lib/status";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const t = useTranslations("status");

  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", getStatusClass(status), className)}>
      {t.has(status) ? t(status) : status}
    </span>
  );
}
