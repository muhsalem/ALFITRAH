import { describe, expect, it } from "vitest";
import { BOOKS, getBook } from "@/lib/books";


describe("Al-Fitrah books", () => {
  it("includes the requested introductory book about Islam", () => {
    expect(getBook("islam")?.title).toBe("الإسلام: مدخلٌ واضح");
  });

  it("includes a book about knowing Allah for Muslims and non-Muslims", () => {
    expect(getBook("knowing-allah")?.audience).toBe("للمسلم وغير المسلم");
  });

  it("includes a book about the Prophet Muhammad", () => {
    expect(getBook("prophet")?.title).toBe("محمد ﷺ: الرسول والإنسان");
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
