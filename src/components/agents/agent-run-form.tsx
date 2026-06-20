"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AgentConfig } from "@/lib/agents/types";
import type { MockProject } from "@/lib/mock-data";

type AgentRunFormProps = {
  agent: AgentConfig;
  projects: MockProject[];
  labels: {
    title: string;
    project: string;
    noProject: string;
    submit: string;
    submitting: string;
    error: string;
  };
};

export function AgentRunForm({ agent, projects, labels }: AgentRunFormProps) {
  const router = useRouter();
  const [projectSlug, setProjectSlug] = useState(projects[0]?.slug ?? "");
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function setField(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const input: Record<string, unknown> = {};
    for (const field of agent.inputFields) {
      const raw = values[field.name] ?? "";
      input[field.name] = field.type === "number" ? Number(raw) : raw;
    }

    try {
      const res = await fetch(`/api/agents/${agent.id}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectSlug: projectSlug || undefined,
          input,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? labels.error);

      router.push(`/agent-runs/${data.run.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : labels.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{labels.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="projectSlug">
              {labels.project}
            </label>
            <select
              id="projectSlug"
              value={projectSlug}
              onChange={(e) => setProjectSlug(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="">{labels.noProject}</option>
              {projects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.brandName})
                </option>
              ))}
            </select>
          </div>

          {agent.inputFields.map((field) => (
            <div key={field.name} className="space-y-2">
              <label className="text-sm font-medium" htmlFor={field.name}>
                {field.label ?? field.name}
                {field.required ? " *" : ""}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(e) => setField(field.name, e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              ) : field.type === "select" ? (
                <select
                  id={field.name}
                  required={field.required}
                  value={values[field.name] ?? ""}
                  onChange={(e) => setField(field.name, e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                >
                  <option value="">—</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  type={field.type === "number" ? "number" : "text"}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(e) => setField(field.name, e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              )}
            </div>
          ))}

          {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}

          <Button type="submit" disabled={loading || agent.status !== "enabled"}>
            {loading ? labels.submitting : labels.submit}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
