import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/components/app-shell";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { params: Promise<{ locale: string }> };

export default async function SettingsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("settings");

  return (
    <AppShell title={t("title")} subtitle={t("subtitle")}>
      <div className="grid max-w-2xl gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("language")}</CardTitle>
          </CardHeader>
          <CardContent>
            <LanguageSwitcher />
            <p className="mt-2 text-xs text-muted-foreground">Default: ru · Supported: ru, hy, en</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("theme")}</CardTitle>
          </CardHeader>
          <CardContent>
            <ThemeSwitcher />
          </CardContent>
        </Card>

        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-base">Auth</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{t("authNote")}</CardContent>
        </Card>

        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-base">Runtime</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{t("runtimeNote")}</CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
