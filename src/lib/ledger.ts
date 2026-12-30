type QueryError = { code?: string } | null | undefined;

/**
 * Whether the donation ledger can be published.
 * Every failed read throws: a missing table or column is a configuration fault,
 * not an empty ledger, and must never be presented as "no donations".
 */
export function ledgerExists(results: readonly { error?: QueryError }[]): boolean {
  const failed = results.map((r) => r.error).find((e) => e != null);
  if (failed) {
    console.error("[ledger] query failed", failed);
    throw new Error("Financial figures are unavailable");
  }
  return true;
}
