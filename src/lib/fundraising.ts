// Single switch for every fundraising surface on the site.
//
// While this is true: the donation and waqf pages show a notice instead of a form,
// links to them disappear from menus, search and the sitemap, and the server refuses
// new donations. Donors who already gave can still follow their donation.
//
// Turn it off only when a licensed entity receives the money and publishes audited figures.
export const FUNDRAISING_PAUSED: boolean = true;

const FUNDRAISING_PATHS: readonly string[] = ["/donate", "/waqf", "/waqf-plans"];

export function isFundraisingPath(href: string): boolean {
  const path = href.split(/[?#]/)[0] ?? href;
  return FUNDRAISING_PATHS.includes(path);
}

/** Drops links to paused fundraising pages; returns the list unchanged once fundraising is open. */
export function withoutPausedLinks<T extends { href: string }>(
  items: readonly T[],
  paused: boolean = FUNDRAISING_PAUSED,
): T[] {
  return paused ? items.filter((item) => !isFundraisingPath(item.href)) : [...items];
}

/** Server-side guard: hiding a form does not stop a direct request. */
export function assertFundraisingOpen(paused: boolean = FUNDRAISING_PAUSED): void {
  if (paused) throw new Error("Donations are paused. No donation was recorded.");
}

/** Page head for a paused fundraising page: no donation promises, and not indexed. */
export function pausedHead(path: string) {
  return {
    meta: [
      { title: "التبرّع متوقّف حاليًّا | الفطرة — Donations are paused | Al-Fitrah" },
      {
        name: "description",
        content: "لا تستقبل منصّة الفطرة أيّ تبرّعات حاليًّا. Al-Fitrah is not accepting donations at the moment.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
