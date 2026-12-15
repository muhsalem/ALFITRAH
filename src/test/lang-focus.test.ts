import { describe, expect, it } from "vitest";
import { FOCUS_LANGS, splitByFocus } from "@/lib/lang-pref";
import { LANG_LIST } from "@/lib/translations";
import { TRANSLATION_LOCALES } from "@/lib/page-translations";

describe("focus languages", () => {
  it("puts exactly the six focus languages first, in order", () => {
    expect(FOCUS_LANGS).toEqual(["ar", "en", "fr", "es", "id", "ur"]);
    const { focus } = splitByFocus(LANG_LIST, (l) => l.code);
    expect(focus.map((l) => l.code)).toEqual(["ar", "en", "fr", "es", "id", "ur"]);
  });

  it("keeps every other language reachable under drafts, losing none", () => {
    const menu = splitByFocus(LANG_LIST, (l) => l.code);
    expect(menu.focus.length + menu.drafts.length).toBe(LANG_LIST.length);
    expect(menu.drafts.some((l) => l.code === "tr")).toBe(true);
    const bar = splitByFocus(TRANSLATION_LOCALES, (l) => l.id);
    expect(bar.focus.length + bar.drafts.length).toBe(TRANSLATION_LOCALES.length);
    expect(bar.drafts.every((l) => !FOCUS_LANGS.includes(l.id))).toBe(true);
  });
});
