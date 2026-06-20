export const PROJECT_TAB_FILES = {
  concept: "concept.md",
  lyrics: "lyrics.md",
  "suno-prompt": "suno-prompt.md",
  "video-prompt": "video-prompt.md",
  "publish-plan": "publish-plan.md",
  analytics: "analytics.md",
} as const;

export type ProjectTabId = keyof typeof PROJECT_TAB_FILES | "runs";

export const PROJECT_TABS: { id: ProjectTabId; labelKey: string }[] = [
  { id: "concept", labelKey: "tabConcept" },
  { id: "lyrics", labelKey: "tabLyrics" },
  { id: "suno-prompt", labelKey: "tabSunoPrompt" },
  { id: "video-prompt", labelKey: "tabVideoPrompt" },
  { id: "publish-plan", labelKey: "tabPublishPlan" },
  { id: "analytics", labelKey: "tabAnalytics" },
  { id: "runs", labelKey: "tabRuns" },
];

export function projectTabToFile(tab: string): string | null {
  if (tab === "runs") return null;
  if (tab in PROJECT_TAB_FILES) {
    return PROJECT_TAB_FILES[tab as keyof typeof PROJECT_TAB_FILES];
  }
  return null;
}

export function isValidProjectTab(tab: string): tab is ProjectTabId {
  return tab === "runs" || tab in PROJECT_TAB_FILES;
}
