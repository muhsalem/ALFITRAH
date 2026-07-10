import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — البيّنة" },
      {
        name: "description",
        content:
          "اكتب سؤالك بسرّيّة تامّة — فريق «البيّنة» سيردّ عليك بهدوءٍ وبدون أحكام، مستندًا إلى القرآن والسنّة.",
      },
      { property: "og:title", content: "تواصل معنا — البيّنة" },
      {
        property: "og:description",
        content: "اكتب سؤالك بسرّيّة. لا ضغط ولا أحكام.",
      },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:image", content: "/og-image-ar.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "البيّنة — تواصل معنا" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "تواصل معنا — البيّنة" },
      { name: "twitter:description", content: "اكتب سؤالك بسرّيّة. لا ضغط ولا أحكام." },
      { name: "twitter:image", content: "/og-image-ar.jpg" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "تواصل معنا — البيّنة",
          inLanguage: "ar",
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-20">
        <ContactForm lang="ar" />
      </main>
    </div>
  );
}
