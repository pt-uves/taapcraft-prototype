import { ledger, r2, type LedgerRow } from "@shared/core.ts";

/** Sales for each of the last `n` days, oldest first. Refunded money is left out. */
export function byDay(rows: LedgerRow[], n: number, pick: (r: LedgerRow) => number = (r) => r.gross) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (n - 1 - i));
    return { label: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), value: r2(rows.filter((r) => r.funds !== "Refunded" && new Date(r.at).toDateString() === d.toDateString()).reduce((a, r) => a + pick(r), 0)) };
  });
}
export function sumBy(rows: LedgerRow[], key: (r: LedgerRow) => string, pick: (r: LedgerRow) => number = (r) => r.gross) {
  const m = new Map<string, number>();
  for (const r of rows) if (r.funds !== "Refunded") m.set(key(r), r2((m.get(key(r)) ?? 0) + pick(r)));
  return [...m].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}
export const isOpen = (r: { status: string }) => ["Placed", "Confirmed", "In progress", "Dispatched", "Refund requested"].includes(r.status);
export const rowsFor = (seller?: string) => ledger(seller).sort((a, b) => +new Date(b.at) - +new Date(a.at));
