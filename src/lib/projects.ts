import {
  discoverProjectSlugs,
  fileExists,
  PROJECT_TAB_FILES,
  readMarkdownFile,
} from "@/lib/markdown/server";
import { mockProjects, type MockProject } from "@/lib/mock-data";

export type DiscoveredProject = MockProject & {
  slug: string;
  contentPath: string;
};

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function listProjects(): Promise<DiscoveredProject[]> {
  const slugs = await discoverProjectSlugs();
  const projects: DiscoveredProject[] = [];

  for (const slug of slugs) {
    const mock = mockProjects.find((p) => p.slug === slug);
    if (mock) {
      projects.push(mock);
      continue;
    }

    const conceptPath = `projects/${slug}/concept.md`;
    const hasConcept = await fileExists(conceptPath);
    projects.push({
      id: `proj_${slug.replace(/-/g, "_")}`,
      slug,
      name: slugToTitle(slug),
      brandName: slugToTitle(slug),
      genre: "—",
      status: "DRAFT",
      contentPath: `projects/${slug}`,
      description: hasConcept ? "Discovered from filesystem" : "Project folder (no concept.md yet)",
    });
  }

  return projects;
}

export async function getProjectBySlug(slug: string): Promise<DiscoveredProject | undefined> {
  const projects = await listProjects();
  return projects.find((p) => p.slug === slug);
}

export async function getProjectTabAvailability(slug: string): Promise<Record<string, boolean>> {
  const result: Record<string, boolean> = {};
  for (const [tab, file] of Object.entries(PROJECT_TAB_FILES)) {
    result[tab] = await fileExists(`projects/${slug}/${file}`);
  }
  return result;
}

export async function readProjectTab(slug: string, tab: string): Promise<string | null> {
  if (tab === "runs") return null;
  if (!(tab in PROJECT_TAB_FILES)) return null;
  const file = PROJECT_TAB_FILES[tab as keyof typeof PROJECT_TAB_FILES];
  return readMarkdownFile(`projects/${slug}/${file}`);
}
