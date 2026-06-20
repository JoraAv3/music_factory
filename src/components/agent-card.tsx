import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AgentConfig } from "@/lib/agents/types";

type AgentCardProps = {
  agent: AgentConfig;
};

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <Link href={`/agents/${agent.id}`}>
      <Card className="h-full transition-colors hover:border-primary/40 hover:bg-accent/30">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base">{agent.name}</CardTitle>
            <Badge variant={agent.status === "enabled" ? "default" : "outline"}>
              {agent.status}
            </Badge>
          </div>
          <CardDescription className="font-mono text-xs">{agent.id}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">{agent.description}</p>
          <p className="mt-2 text-xs text-muted-foreground">Role: {agent.role}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
