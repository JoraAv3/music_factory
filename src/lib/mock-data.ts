export type ProjectStatus = "DRAFT" | "ACTIVE" | "PAUSED" | "ARCHIVED";

export type MockProject = {
  id: string;
  slug: string;
  name: string;
  brandName: string;
  genre: string;
  status: ProjectStatus;
  contentPath: string;
  description: string;
};

export type MockCalendarEvent = {
  id: string;
  projectSlug: string;
  title: string;
  platform: string;
  scheduledAt: string;
  status: string;
};

export type MockAnalyticsRow = {
  platform: string;
  metric: string;
  value: string;
  target: string;
};

export const mockProjects: MockProject[] = [
  {
    id: "proj_armenian_reggae",
    slug: "armenian-reggae",
    name: "Armenian Reggae",
    brandName: "Sevan Sun",
    genre: "armenian reggae / dancehall",
    status: "ACTIVE",
    contentPath: "projects/armenian-reggae",
    description: "Shorts-first Armenian summer reggae brand. First track: Luys.",
  },
];

export const mockCalendarEvents: MockCalendarEvent[] = [
  {
    id: "cal_1",
    projectSlug: "armenian-reggae",
    title: "Release Luys — TikTok A",
    platform: "TikTok",
    scheduledAt: "2026-06-25T18:00:00",
    status: "planned",
  },
  {
    id: "cal_2",
    projectSlug: "armenian-reggae",
    title: "Spotify — Luys OUT",
    platform: "Spotify",
    scheduledAt: "2026-06-25T00:00:00",
    status: "planned",
  },
  {
    id: "cal_3",
    projectSlug: "armenian-reggae",
    title: "YouTube Shorts SEO",
    platform: "YouTube",
    scheduledAt: "2026-06-26T13:00:00",
    status: "planned",
  },
  {
    id: "cal_4",
    projectSlug: "armenian-reggae",
    title: "Track #2 Sevan — production",
    platform: "Internal",
    scheduledAt: "2026-07-02T10:00:00",
    status: "planned",
  },
];

export const mockAnalytics: MockAnalyticsRow[] = [
  { platform: "TikTok", metric: "Followers", value: "—", target: "400 (D30)" },
  { platform: "TikTok", metric: "Avg views/post", value: "—", target: "800 (D30)" },
  { platform: "TikTok", metric: "3-sec retention", value: "—", target: ">58%" },
  { platform: "Spotify", metric: "Monthly listeners", value: "—", target: "80 (D30)" },
  { platform: "YouTube", metric: "Subscribers", value: "—", target: "300 (D90)" },
];

export function getProjectBySlug(slug: string): MockProject | undefined {
  return mockProjects.find((p) => p.slug === slug);
}

export const mockTrends = [
  { id: "t1", title: "Golden hour reggae Shorts", signal: "rising", platform: "TikTok" },
  { id: "t2", title: "Armenian summer POV captions", signal: "watch", platform: "TikTok" },
  { id: "t3", title: "Add to Music App funnel", signal: "stable", platform: "Spotify" },
];
