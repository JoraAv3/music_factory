import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import type { MockProject } from "@/lib/mock-data";

type ProjectCardProps = {
  project: MockProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <Card className="h-full transition-colors hover:border-primary/40 hover:bg-accent/30">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base">{project.name}</CardTitle>
            <StatusBadge status={project.status} />
          </div>
          <CardDescription>{project.brandName} · {project.genre}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
