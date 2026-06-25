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
