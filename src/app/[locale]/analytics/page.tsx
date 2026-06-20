import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarkdownViewer } from "@/components/markdown-viewer";
import { readMarkdownFile } from "@/lib/content";
import { mockAnalytics } from "@/lib/mock-data";

type Props = { params: Promise<{ locale: string }> };

export default async function AnalyticsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("analytics");

  const projectAnalytics = await readMarkdownFile("projects/armenian-reggae/analytics.md");

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">KPI snapshot (mock)</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-2 pr-4 font-medium">Platform</th>
                <th className="pb-2 pr-4 font-medium">Metric</th>
                <th className="pb-2 pr-4 font-medium">Current</th>
                <th className="pb-2 font-medium">Target</th>
              </tr>
            </thead>
            <tbody>
              {mockAnalytics.map((row, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="py-2 pr-4">{row.platform}</td>
                  <td className="py-2 pr-4">{row.metric}</td>
                  <td className="py-2 pr-4 text-muted-foreground">{row.value}</td>
                  <td className="py-2">{row.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {projectAnalytics ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">armenian-reggae/analytics.md</CardTitle>
          </CardHeader>
          <CardContent>
            <MarkdownViewer content={projectAnalytics} className="max-w-none" />
          </CardContent>
        </Card>
      ) : null}
    </AppShell>
  );
}
