import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TrustedSources } from "@/components/site/TrustedSources";

export const Route = createFileRoute("/trusted-sources")({
  head: () => ({
    meta: [
      { title: "مصادر موثوقة للتعرّف على الإسلام | البيّنة — Al-Bayyinah" },
      {
        name: "description",
        content:
          "روابط مباشرة إلى أعرق المؤسّسات الدعويّة: IslamHouse، منصّة البيّنة الكويتيّة، ولجنة التعريف بالإسلام EDC.",
      },
      { property: "og:title", content: "مصادر موثوقة | البيّنة" },
      {
        property: "og:description",
        content: "شركاؤنا الدعويّون الموثوقون — بأكثر من 100 لغة.",
      },
      { property: "og:type", content: "website" },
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
