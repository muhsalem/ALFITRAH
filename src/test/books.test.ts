import { describe, expect, it } from "vitest";
import { BOOKS, getBook } from "@/lib/books";
import { getTrust } from "@/lib/content-trust";


describe("Al-Fitrah books", () => {
  it("resolves the Islam book with its own six chapters", () => {
    expect(getBook("islam")?.chapters.map((chapter) => chapter.id)).toEqual(["meaning", "tawhid", "revelation", "messengers", "practice", "next-step"]);
  });

  it("includes a book about knowing Allah for Muslims and non-Muslims", () => {
    expect(getBook("knowing-allah")?.audience).toBe("للمسلم وغير المسلم");
  });

  it("resolves the Prophet book separately from the other books", () => {
    expect(getBook("prophet")?.id).toBe("prophet");
    expect(getBook("prophet")?.related.href).toBe("/seerah");
  });
  it.each(["islam", "knowing-allah", "prophet"])("keeps %s without unverified reviewer or approval date", (id) => {
    const trust = getTrust(`/books/${id}`);
    expect(trust).not.toBeNull();
    expect(trust?.reviewer).toBeNull();
    expect(trust?.lastReview).toBeNull();
    expect(trust?.certainty).toBe("informational");
  });
  it("does not substitute another book for an unknown identifier", () => {
    expect(getBook("missing-book")).toBeUndefined();
  });

  it("keeps exactly three complete, sourced short books", () => {
    expect(BOOKS).toHaveLength(3);
    for (const book of BOOKS) {
      expect(book.chapters.length).toBeGreaterThanOrEqual(6);
      expect(book.readMinutes).toBeGreaterThan(0);
      for (const chapter of book.chapters) {
        expect(chapter.paragraphs.length).toBeGreaterThanOrEqual(2);
        expect(chapter.citations.length).toBeGreaterThan(0);
      }
    }
  });
});
