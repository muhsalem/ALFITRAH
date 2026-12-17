export const QURAN_RECITERS = [
  {
    id: "abdulbasit",
    arName: "عبد الباسط عبد الصمد",
    enName: "Abdul Basit Abdus Samad",
    server: "https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/",
  },
  {
    id: "husary",
    arName: "محمود خليل الحصري",
    enName: "Mahmoud Khalil Al-Husary",
    server: "https://cdn.mp3quran.net/audio/mahmoud-husary/r1/",
  },
] as const;

export type QuranReciter = (typeof QURAN_RECITERS)[number];

export function quranAudioUrl(reciter: QuranReciter, surah: number) {
  return `${reciter.server}${String(surah).padStart(3, "0")}.mp3`;
}