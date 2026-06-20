import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockCalendarEvents } from "@/lib/mock-data";

type Props = { params: Promise<{ locale: string }> };

export default async function CalendarPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("calendar");

  const sorted = [...mockCalendarEvents].sort(
    (a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
  );

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      <div className="space-y-3">
        {sorted.map((event) => (
          <Card key={event.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
              <div>
                <CardTitle className="text-base">{event.title}</CardTitle>
                <p className="text-xs text-muted-foreground">{event.projectSlug}</p>
              </div>
              <Badge variant="outline">{event.platform}</Badge>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {new Date(event.scheduledAt).toLocaleString()} · {event.status}
            </CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
