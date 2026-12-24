import { isMissingTable } from "./impact-totals";

type QueryError = { code?: string } | null | undefined;

/**
 * Whether the donation ledger can be published.
 * False while its tables or columns have not been created; any other failure throws,
 * so an outage is never shown to the public as a zero.
 */
export function ledgerExists(results: readonly { error?: QueryError }[]): boolean {
  const errors = results.map((r) => r.error).filter((e) => e != null);
  const failed = errors.find((e) => !isMissingTable(e) && e.code !== "42703");
  if (failed) {
    console.error("[ledger] query failed", failed);
    throw new Error("Financial figures are unavailable");
  }
  return errors.length === 0;
}
