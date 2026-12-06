import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TrustedSources } from "@/components/site/TrustedSources";

export const Route = createFileRoute("/trusted-sources")({
  head: () => ({
    meta: [
      { title: "مصادر موثوقة للتعرّف على الإسلام | الفطرة — Al-Fitrah" },
      {
        name: "description",
        content:
          "روابط مباشرة إلى أعرق المؤسّسات الدعويّة: IslamHouse، Byenah، ولجنة التعريف بالإسلام EDC.",
      },
      { property: "og:title", content: "مصادر موثوقة | الفطرة" },
      {
        property: "og:description",
        content: "مصادر خارجية متعددة اللغات؛ إدراجها لا يعني شراكة أو إشرافًا أو اعتمادًا للمحتوى.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "/trusted-sources" },
    ],
    links: [{ rel: "canonical", href: "/trusted-sources" }],
  }),
  component: () => (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-24">
        <TrustedSources lang="ar" />
      </main>
    </div>
  ),
});
