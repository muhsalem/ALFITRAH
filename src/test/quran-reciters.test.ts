import { describe, expect, it } from "vitest";
import { QURAN_RECITERS, quranAudioUrl } from "../lib/quran-reciters";

describe("requested Quran reciters", () => {
  it("offers Abdul Basit and Al-Husary instead of the former reciter", () => {
    expect(QURAN_RECITERS.map((reciter) => reciter.id)).toEqual(["abdulbasit", "husary"]);
  });
  it.each(QURAN_RECITERS)("uses $id for every selected surah", (reciter) => {
    expect(quranAudioUrl(reciter, 1)).toBe(`${reciter.server}001.mp3`);
    expect(quranAudioUrl(reciter, 114)).toBe(`${reciter.server}114.mp3`);
  });
});