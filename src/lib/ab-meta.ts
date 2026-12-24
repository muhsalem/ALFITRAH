import { z } from "zod";

/** Extra data stored with a public analytics event. Anyone can send it, so its size is capped. */
export const abMetaSchema = z
  .record(z.string().max(64), z.any())
  .refine((m) => Object.keys(m).length <= 40 && JSON.stringify(m).length <= 4000, "meta too large");
