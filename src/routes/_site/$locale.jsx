import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { SITE_LOCALES } from "@/lib/i18n/siteTranslations";

export const Route = createFileRoute("/_site/$locale")({
  beforeLoad: ({ params }) => {
    if (!SITE_LOCALES.includes(params.locale)) {
      throw redirect({ to: "/" });
    }
  },
  component: () => <Outlet />,
});
