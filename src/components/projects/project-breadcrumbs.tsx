import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectBreadcrumbsProps = {
  projectName: string;
  projectSlug: string;
  tabLabel: string;
  projectsLabel: string;
  className?: string;
};

export function ProjectBreadcrumbs({
  projectName,
  projectSlug,
  tabLabel,
  projectsLabel,
  className,
}: ProjectBreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground", className)}
    >
      <Link href="/projects" className="hover:text-foreground">
        {projectsLabel}
      </Link>
      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
      <Link href={`/projects/${projectSlug}`} className="hover:text-foreground">
        {projectName}
      </Link>
      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
      <span className="font-medium text-foreground">{tabLabel}</span>
    </nav>
  );
}
