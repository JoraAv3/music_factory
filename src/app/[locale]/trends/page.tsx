import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarkdownViewer } from "@/components/markdown-viewer";
import { readMarkdownFile } from "@/lib/content";
import { mockTrends } from "@/lib/mock-data";

type Props = { params: Promise<{ locale: string }> };

export default async function TrendsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("trends");

  const trendsLog = await readMarkdownFile("knowledge/trends-log.md");

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockTrends.map((trend) => (
          <Card key={trend.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm">{trend.title}</CardTitle>
                <Badge variant="outline">{trend.signal}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{trend.platform}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {trendsLog ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">trends-log.md</CardTitle>
          </CardHeader>
          <CardContent>
            <MarkdownViewer content={trendsLog} className="max-w-none" />
          </CardContent>
        </Card>
      ) : null}
    </AppShell>
  );
}
