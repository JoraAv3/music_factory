import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type MarkdownBreadcrumbsProps = {
  filePath: string;
  rootLabel: string;
  rootHref?: string;
  className?: string;
};

export function MarkdownBreadcrumbs({
  filePath,
  rootLabel,
  rootHref = "/knowledge",
  className,
}: MarkdownBreadcrumbsProps) {
  const segments = filePath.split("/");
  const fileName = segments.pop()!;

  let cumulative = "";
  const dirCrumbs = segments.map((seg) => {
    cumulative = cumulative ? `${cumulative}/${seg}` : seg;
    const hrefPath = cumulative.split("/").map(encodeURIComponent).join("/");
    return { label: seg, href: `${rootHref}/${hrefPath}` };
  });

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground", className)}
    >
      <Link href={rootHref} className="hover:text-foreground">
        {rootLabel}
      </Link>
      {dirCrumbs.map((crumb) => (
        <span key={crumb.href} className="flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link href={crumb.href} className="hover:text-foreground">
            {crumb.label}
          </Link>
        </span>
      ))}
      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
      <span className="font-medium text-foreground">{fileName}</span>
    </nav>
  );
}
