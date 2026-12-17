"use client";
import { useSyncExternalStore } from "react";
import { getState, subscribe, type State } from "@shared/core.ts";

export const useStore = <T,>(f: (s: State) => T): T => f(useSyncExternalStore(subscribe, getState, getState));

const never = () => () => {};
/** False on the server and during hydration. The demo data lives in this browser, so pages render only there. */
export const useMounted = () => useSyncExternalStore(never, () => true, () => false);

// Which business the vendor portal is showing. Kept apart from the demo data so a reset returns to the bakery.
const KEY = "taapcraft-vendor", subs = new Set<() => void>();
const sub = (f: () => void) => { subs.add(f); window.addEventListener("storage", f); return () => { subs.delete(f); window.removeEventListener("storage", f); }; };
const read = () => { try { return localStorage.getItem(KEY) ?? "v-bakery"; } catch { return "v-bakery"; } };
export const setVendorId = (id: string) => { try { localStorage.setItem(KEY, id); } catch { /* storage blocked: stay on the bakery */ } subs.forEach((f) => f()); };
export function useVendor() {
  const id = useSyncExternalStore(sub, read, () => "v-bakery"), vs = useStore((s) => s.vendors);
  return vs.find((v) => v.id === id) ?? vs.find((v) => v.id === "v-bakery")!;
}

export function downloadCsv(name: string, rows: (string | number)[][]) {
  // A leading = + - @ would run as a formula in Excel.
  const cell = (x: string | number) => { const t = String(x); return `"${(typeof x === "string" && /^[=+\-@]/.test(t) ? "'" + t : t).replace(/"/g, '""')}"`; };
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + rows.map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" }));
  a.download = `${name}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
