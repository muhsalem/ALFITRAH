import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — الفطرة" },
      {
        name: "description",
        content:
          "اكتب سؤالك بسرّيّة تامّة — فريق «الفطرة» سيردّ عليك بهدوءٍ وبدون أحكام، مستندًا إلى القرآن والسنّة.",
      },
      { property: "og:title", content: "تواصل معنا — الفطرة" },
      {
        property: "og:description",
        content: "اكتب سؤالك بسرّيّة. لا ضغط ولا أحكام.",
      },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — تواصل معنا" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "تواصل معنا — الفطرة" },
      { name: "twitter:description", content: "اكتب سؤالك بسرّيّة. لا ضغط ولا أحكام." },
      { name: "twitter:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "تواصل معنا — الفطرة",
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
