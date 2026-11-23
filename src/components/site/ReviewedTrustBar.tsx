import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPublishedCms } from "@/lib/cms.functions";
import { decodeTrust } from "@/lib/page-translations";
import { hasCompletedReview } from "@/lib/guidance-review";
import { TrustBar } from "./TrustBar";

/** Trust bar for hand-built reviewable pages: shows the approved CMS correction and passes its review evidence to the badge. */
export function ReviewedTrustBar({ slug }: { slug: string }) {
  const fetchCms = useServerFn(getPublishedCms);
  const { data } = useQuery({ queryKey: ["cms-translation", "ar", slug], queryFn: () => fetchCms({ data: { kind: "article", locale: "ar" } }), staleTime: 5 * 60 * 1000, retry: false });
  const entry = data?.find((row) => row.slug === slug);
  const decoded = entry ? decodeTrust(entry.body) : null;
  const approved = !!entry && !!decoded && hasCompletedReview(decoded.trust ?? null, entry.title, entry.summary, decoded.text);
  return (
    <>
      {approved && entry && decoded && (
        <section dir="rtl" className="max-w-3xl mx-auto my-8 rounded-2xl border border-border bg-card p-6 font-arabic">
          <p className="text-xs text-primary mb-2">النص المعتمد بعد المراجعة</p>
          <h2 className="text-2xl mb-2">{entry.title}</h2>
          {entry.summary && <p className="text-muted-foreground mb-4 leading-loose">{entry.summary}</p>}
          {decoded.text.split(/\n{2,}/).map((p, i) => <p key={i} className="leading-loose whitespace-pre-line mb-3">{p}</p>)}
        </section>
      )}
      <TrustBar path={`/${slug}`} reviewTrust={approved ? decoded?.trust : null} />
    </>
  );
}
