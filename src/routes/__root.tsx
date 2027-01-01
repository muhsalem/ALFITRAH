import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SITE_LANGS } from "@/lib/hreflang";
import { isRtlLang } from "@/lib/lang-pref";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ConsentBanner } from "../components/site/ConsentBanner";
import { AccessibilityBar } from "../components/site/AccessibilityBar";
import { ReportButton } from "../components/site/ReportButton";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "الفطرة — Al-Fitrah | تعرّف على الإسلام" },
      { name: "description", content: "الفطرة — منصّة دعويّة هادئة للتعريف بالإسلام: مَن هو الله، مَن هو محمد ﷺ، ولماذا الإسلام؟ بلغات متعدّدة." },
      { name: "author", content: "Al-Fitrah — الفطرة" },
      { name: "theme-color", content: "#14213D" },
      { property: "og:site_name", content: "Al-Fitrah — الفطرة" },
      { property: "og:title", content: "الفطرة — Al-Fitrah | Discover Islam" },
      { property: "og:description", content: "A peaceful invitation to discover Islam — who is Allah, who is Muhammad ﷺ, and why Islam." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image.jpg?v=fitrah-2027" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — Al-Fitrah" },
      { name: "twitter:image", content: "https://fitrahglobal.lovable.app/og-image.jpg?v=fitrah-2027" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Al-Fitrah — الفطرة" },
      { name: "twitter:description", content: "A peaceful invitation to discover Islam." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        children: `(function(){try{var t=localStorage.getItem('noor-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');var p=location.pathname;if(p.indexOf('/en')===0){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "/#website",
              name: "Al-Fitrah — الفطرة",
              alternateName: "Discover Islam",
              inLanguage: ["ar", "en"],
              description:
                "A peaceful invitation to discover Islam — who is Allah, who is Muhammad ﷺ, and why Islam.",
            },
            {
              "@type": "Organization",
              "@id": "/#org",
              name: "Al-Fitrah — الفطرة",
              url: "/",
              logo: "/favicon.png",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // Derive language + direction from the URL so SSR output is already correct
  // for crawlers (client-side sync happens in SiteHeader / LanguageLanding).
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const seg = pathname.split("/")[1] ?? "";
  const lang = SITE_LANGS.includes(seg as never) ? seg : "ar";
  const dir = isRtlLang(lang) ? "rtl" : "ltr";

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}



function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // Arabic pages live at the root (no language prefix).
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const seg = pathname.split("/")[1] ?? "";
  const pageLang: "ar" | "en" = SITE_LANGS.includes(seg as never) && seg !== "ar" ? "en" : "ar";

  useEffect(() => {
    // Quiet fallback: no-op unless VITE_SENTRY_DSN is set.
    import("../lib/sentry").then((m) => m.initSentry()).catch(() => {});
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Skip-to-content link for keyboard/screen-reader users (a11y). */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:shadow-lg"
      >
        تجاوز إلى المحتوى الرئيسي
      </a>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <ConsentBanner />
      <AccessibilityBar lang={pageLang} />
      <ReportButton lang={pageLang} />
    </QueryClientProvider>
  );

}

