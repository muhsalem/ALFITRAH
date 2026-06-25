import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ConvertNow } from "@/components/site/ConvertNow";

export const Route = createFileRoute("/for-christians")({
  head: () => ({
    meta: [
      { title: "For Christians — Jesus, the Trinity & the Bible | Al-Bayyinah" },
      {
        name: "description",
        content:
          "Honest answers for Christian seekers: Jesus in Islam, the Trinity, the Crucifixion, and the preservation of scripture — with biblical references.",
      },
      { property: "og:title", content: "For Christians — Al-Bayyinah" },
      {
        property: "og:description",
        content:
          "Jesus, the Trinity, the Crucifixion, and scripture — addressed honestly from both the Bible and the Qur'an.",
      },
    ],
    links: [{ rel: "canonical", href: "https://noor.lovable.app/for-christians" }],
  }),
  component: ForChristiansPage,
});

type Block = { q: string; a: string; refs?: string[] };

const BLOCKS: Block[] = [
  {
    q: "Did Jesus (peace be upon him) ever say: ‘I am God, worship me’?",
    a: "Nowhere in the four Gospels does Jesus utter those words. What he did say is that the Father is greater than him (John 14:28), that he can do nothing of himself (John 5:30), and that eternal life is to know the Father as ‘the only true God’ (John 17:3). The Qur'an honours him as Messiah, Word of God, and a mighty prophet — but not as God.",
    refs: ["John 14:28", "John 5:30", "John 17:3", "Qur'an 4:171", "Qur'an 5:75"],
  },
  {
    q: "What about the Trinity?",
    a: "The word ‘Trinity’ is not in the Bible. The clearest monotheistic verse Jesus quoted is Mark 12:29 — ‘Hear, O Israel, the Lord our God is one Lord.’ This is the same call as the Shahada: there is no god but the One God. Islam preserves Jesus' own creed.",
    refs: ["Mark 12:29", "Deuteronomy 6:4", "Qur'an 112:1-4"],
  },
  {
    q: "Was Jesus really crucified?",
    a: "The Qur'an (4:157) says they did not kill him nor crucify him, but it was made to appear so. God raised him to Himself. Interestingly, the earliest disciples were divided on this very point — and the Gospel of Barnabas, plus several early Jewish-Christian sects (Ebionites, Basilideans), held the same view centuries before Islam.",
    refs: ["Qur'an 4:157-158", "Qur'an 3:55"],
  },
  {
    q: "Why do Muslims say the Bible was changed?",
    a: "Muslims believe the original message of every prophet — including Jesus — was pure revelation from God. Over centuries of translation, council decisions (Nicaea 325 CE), and lost originals, the text was edited. Modern biblical scholars themselves admit thousands of textual variants. The Qur'an, by contrast, has been preserved word-for-word in the same Arabic for over 1,400 years, memorised by millions.",
    refs: ["Qur'an 5:13-15", "Qur'an 15:9"],
  },
  {
    q: "Will I lose Jesus if I become Muslim?",
    a: "No — you will love him more, not less. Muslims must believe in Jesus to be Muslim. We honour his mother Mary (an entire chapter of the Qur'an is named after her), believe in his miraculous birth, his miracles, his second coming, and his role as Messiah. You only lose the doctrine that troubled your reason — you keep Jesus himself.",
    refs: ["Qur'an 3:45", "Qur'an 19 (Surat Maryam)"],
  },
  {
    q: "What about original sin?",
    a: "Islam teaches every child is born pure — fitrah — with no inherited sin. You are not guilty for Adam's mistake. You answer only for your own choices, and God's mercy is wider than any sin you could carry. No intermediary is needed: you speak to God directly.",
    refs: ["Qur'an 35:18", "Qur'an 39:53"],
  },
];

function ForChristiansPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="en" />
      <main className="pt-24 pb-32">
        <section className="max-w-3xl mx-auto px-6">
          <p className="text-xs tracking-[0.4em] font-display text-gold uppercase mb-4 text-center">
            For Christian Seekers
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary text-center text-balance leading-tight">
            You don't have to leave Jesus.
            <br />
            <span className="text-gold">You only have to follow him further.</span>
          </h1>
          <p className="mt-6 text-lg text-foreground/80 text-center max-w-2xl mx-auto leading-relaxed">
            Six honest questions every thoughtful Christian asks — answered from both the Bible and the
            Qur'an, without insult and without spin.
          </p>

          <div className="mt-14 space-y-6">
            {BLOCKS.map((b, i) => (
              <article
                key={i}
                className="border border-border/60 rounded-2xl p-6 md:p-8 bg-card/40 hover:border-gold/50 transition"
              >
                <h2 className="font-display text-xl md:text-2xl font-semibold text-primary mb-3">
                  {i + 1}. {b.q}
                </h2>
                <p className="text-foreground/85 leading-relaxed">{b.a}</p>
                {b.refs && (
                  <p className="mt-4 text-xs text-muted-foreground font-mono">
                    {b.refs.join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="mt-16 text-center bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 arabesque-bg">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Jesus said: <em>"Hear, O Israel, the Lord our God is one Lord."</em>
            </h3>
            <p className="text-white/80 mb-6">Mark 12:29 — the same truth the Qur'an proclaims.</p>
            <a
              href="#shahada"
              className="inline-flex items-center px-6 py-3 rounded-full bg-gold-gradient text-white font-semibold hover:shadow-glow transition-shadow"
            >
              Read the Shahada →
            </a>
          </div>

          <div className="mt-10 text-center">
            <Link to="/en" className="text-sm text-gold hover:underline">
              ← Back to Al-Bayyinah
            </Link>
          </div>
        </section>
      </main>
      <ConvertNow lang="en" />
    </div>
  );
}
