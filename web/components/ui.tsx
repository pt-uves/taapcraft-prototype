"use client";
import { ChevronDown, Download, Search, X, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export const Logo = ({ dark, className }: { dark?: boolean; className?: string }) => <span className={cx("font-extrabold tracking-tight", dark ? "text-white" : "text-ink", className)}>Taap<span className={dark ? "text-aqua" : "text-[#0b8fe8]"}>Craft</span></span>;

export function Bot({ size = 48, full }: { size?: number; full?: boolean }) {
  const id = useId();
  return <svg aria-hidden width={size} height={size * (full ? 1.15 : 0.82)} viewBox={full ? "0 0 120 138" : "6 4 108 88"} fill="none" strokeLinecap="round" className="shrink-0">
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f3fbff" /><stop offset=".55" stopColor="#8fdcff" /><stop offset="1" stopColor="#3a6ff0" /></linearGradient><linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#15307f" /><stop offset="1" stopColor="#050b2c" /></linearGradient></defs>
    {full && <><path d="M36 96 Q60 84 84 96 L90 138 H30 Z" fill={`url(#${id}s)`} /><rect x="48" y="104" width="24" height="22" rx="7" fill="#0a1c5c" /><text x="60" y="121" fontSize="16" fontWeight="bold" fill="#4ff5f0" textAnchor="middle">T</text><path d="M86 106 Q104 100 104 82" stroke="#8fdcff" strokeWidth="10" /><circle cx="104" cy="76" r="9" fill="#e6f8ff" /><path d="M34 106 Q22 116 26 130" stroke="#8fdcff" strokeWidth="10" /></>}
    <ellipse cx="13" cy="50" rx="7" ry="14" fill="#1fd6f2" /><ellipse cx="107" cy="50" rx="7" ry="14" fill="#1fd6f2" />
    <rect x="14" y="8" width="92" height="80" rx="38" fill={`url(#${id}s)`} /><rect x="23" y="22" width="74" height="54" rx="26" fill={`url(#${id}f)`} stroke="#2fe9f5" strokeWidth="1.5" />
    <g stroke="#4ff5f0" strokeWidth="5"><path d="M36 50 Q43 40 50 50" /><path d="M70 50 Q77 40 84 50" /><path d="M52 60 Q60 68 68 60" strokeWidth="4" /></g>
  </svg>;
}
/* eslint-disable-next-line @next/next/no-img-element -- local demo photos, already sized */
export const Img = ({ n, className, alt = "" }: { n: string; className?: string; alt?: string }) => <img src={`/img/${n}.jpg`} alt={alt} className={cx("shrink-0 bg-lilac object-cover", className)} />;
export const Avatar = ({ n, className = "size-9" }: { n: string; className?: string }) => <Img n={n} className={cx("rounded-full", className)} />;

export function Btn({ kind = "cta", small, icon: I, className, children, ...p }: { kind?: "cta" | "purple" | "ghost" | "danger" | "white"; small?: boolean; icon?: LucideIcon } & ComponentProps<"button">) {
  return <button type="button" {...p} className={cx("inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition hover:brightness-[.97] active:scale-[.98]", small ? "h-9 px-4 text-[13px]" : "h-11 px-5 text-sm", { cta: "cta-grad text-white", purple: "purple-grad text-white", ghost: "bg-lilac text-ink", danger: "bg-[#ffe4ea] text-[#b3122f]", white: "bg-white text-ink ring-1 ring-line" }[kind], className)}>{I && <I size={small ? 15 : 17} aria-hidden />}{children}</button>;
}
const tones = { green: "bg-[#dcfbe6] text-[#0b6b36]", red: "bg-[#ffe4ea] text-[#b3122f]", amber: "bg-[#fff0dc] text-[#8f4100]", blue: "bg-[#e0edff] text-[#0b4fb5]", purple: "bg-violet text-[#6420c9]", grey: "bg-lilac text-sub" };
export type Tone = keyof typeof tones;
const toneOf = (s: string): Tone => /^(completed|confirmed|verified|live|released|accepted|active|matched|resolved|open)/i.test(s) ? "green" : /cancel|reject|suspend|removed/i.test(s) ? "red" : /refund|pending|new|placed|held|reported|mismatch/i.test(s) ? "amber" : /dispatch|sent|progress/i.test(s) ? "blue" : "grey";
export const Badge = ({ children, tone }: { children: string; tone?: Tone }) => <span className={cx("inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold", tones[tone ?? toneOf(children)])}>{children}</span>;

export const Card = ({ title, sub, action, className, children, pad = true }: { title?: ReactNode; sub?: ReactNode; action?: ReactNode; className?: string; children?: ReactNode; pad?: boolean }) => <section className={cx("min-w-0 rounded-[22px] border border-line bg-white shadow-card", className)}>
  {(title || action) && <header className="flex items-start justify-between gap-4 px-5 pt-5"><div><h2 className="text-[17px] font-extrabold">{title}</h2>{sub && <p className="mt-0.5 text-[13px] text-sub">{sub}</p>}</div>{action}</header>}
  <div className={pad ? "p-5" : title ? "pt-4" : ""}>{children}</div></section>;

export const Stat = ({ icon: I, label, value, note, tone = "purple", onClick }: { icon: LucideIcon; label: string; value: ReactNode; note?: ReactNode; tone?: Tone; onClick?: () => void }) => {
  const body = <><span className={cx("grid size-11 place-items-center rounded-2xl", tones[tone])}><I size={21} aria-hidden /></span><span className="min-w-0"><span className="block text-[13px] font-semibold text-sub">{label}</span><span className="block text-[26px] font-extrabold leading-8 tracking-tight">{value}</span>{note && <span className="block text-xs text-sub">{note}</span>}</span></>;
  const c = "flex items-center gap-4 rounded-[22px] border border-line bg-white p-5 text-left shadow-card";
  return onClick ? <button type="button" onClick={onClick} className={cx(c, "transition hover:border-grape/40")}>{body}</button> : <div className={c}>{body}</div>;
};

export const Page = ({ title, sub, actions, children }: { title: string; sub?: string; actions?: ReactNode; children: ReactNode }) => <div className="space-y-5"><header className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[28px] font-extrabold leading-9">{title}</h1>{sub && <p className="mt-1 text-[15px] text-sub">{sub}</p>}</div><div className="flex flex-wrap gap-2">{actions}</div></header>{children}</div>;

export const Tabs = ({ items, val, on, count }: { items: readonly string[]; val: string; on: (s: string) => void; count?: (s: string) => number }) => <div role="tablist" className="flex gap-1.5 overflow-x-auto">{items.map((i) => { const n = count?.(i) ?? 0; return <button key={i} type="button" role="tab" aria-selected={val === i} onClick={() => on(i)} className={cx("flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm", val === i ? "aqua-grad font-extrabold" : "bg-white font-semibold text-sub ring-1 ring-inset ring-line hover:text-ink")}>{i}{n > 0 && <span className={cx("rounded-full px-1.5 text-xs font-bold", val === i ? "bg-ink text-white" : "bg-lilac")}>{n}</span>}</button>; })}</div>;

export const SearchBox = ({ val, on, ph = "Search" }: { val: string; on: (s: string) => void; ph?: string }) => <label className="flex h-10 min-w-56 items-center gap-2 rounded-full bg-white px-4 ring-1 ring-inset ring-line focus-within:ring-2 focus-within:ring-grape"><Search size={16} className="text-sub" aria-hidden /><input aria-label={ph} value={val} onChange={(e) => on(e.target.value)} placeholder={ph} className="w-full bg-transparent text-sm outline-none placeholder:text-sub" /></label>;

const box = "w-full rounded-2xl border border-line bg-white px-4 text-[15px] outline-none focus:border-grape focus:ring-2 focus:ring-grape/20";
export const Field = ({ label, hint, area, ...p }: { label: string; hint?: string; area?: boolean } & ComponentProps<"input">) => <label className="block"><span className="mb-1.5 block text-[13px] font-bold">{label}</span>{area ? <textarea {...(p as ComponentProps<"textarea">)} rows={3} className={cx(box, "py-3")} /> : <input {...p} className={cx(box, "h-11")} />}{hint && <span className="mt-1 block text-xs text-sub">{hint}</span>}</label>;
export const Select = ({ label, items, val, on }: { label: string; items: readonly (string | [string, string])[]; val: string; on: (s: string) => void }) => <label className="block"><span className="mb-1.5 block text-[13px] font-bold">{label}</span><span className="relative block"><select value={val} onChange={(e) => on(e.target.value)} className={cx(box, "h-11 appearance-none pr-10")}>{items.map((i) => { const [v, t] = typeof i === "string" ? [i, i] : i; return <option key={v} value={v}>{t}</option>; })}</select><ChevronDown size={17} className="pointer-events-none absolute right-4 top-3.5 text-sub" aria-hidden /></span></label>;
export const Toggle = ({ on, set, label }: { on: boolean; set: () => void; label: string }) => <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={set} className={cx("relative h-7 w-12 shrink-0 rounded-full transition", on ? "bg-teal" : "bg-[#b9c0d8]")}><span className={cx("absolute left-1 top-1 size-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} /></button>;

export type Col<R> = { h: string; cell: (r: R) => ReactNode; right?: boolean; className?: string };
export function Table<R>({ cols, rows, id, onRow, empty }: { cols: Col<R>[]; rows: R[]; id: (r: R) => string; onRow?: (r: R) => void; empty: string }) {
  const [n, setN] = useState(12);
  if (!rows.length) return <div className="flex flex-col items-center gap-2 px-6 py-14 text-center"><Bot size={64} /><p className="max-w-sm text-[15px] text-sub">{empty}</p></div>;
  return <><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-line text-left text-[12.5px] text-sub">{cols.map((c, i) => <th key={i} scope="col" className={cx("whitespace-nowrap px-4 py-3 font-semibold", c.right && "text-right")}>{c.h}</th>)}</tr></thead>
    <tbody>{rows.slice(0, n).map((r) => <tr key={id(r)} onClick={onRow && (() => onRow(r))} className={cx("border-b border-line/70 last:border-0", onRow && "cursor-pointer hover:bg-paper")}>{cols.map((c, i) => <td key={i} className={cx("whitespace-nowrap px-4 py-3 align-middle", c.right && "text-right", c.className)}>{i === 0 && onRow ? <button type="button" onClick={(e) => { e.stopPropagation(); onRow(r); }} className="block w-full text-left">{c.cell(r)}</button> : c.cell(r)}</td>)}</tr>)}</tbody></table></div>
    {rows.length > n && <div className="border-t border-line p-3 text-center"><Btn small kind="ghost" onClick={() => setN(n + 20)}>Show more ({rows.length - n})</Btn></div>}</>;
}
export const Item = ({ img, t, sub, round }: { img: string; t: ReactNode; sub?: ReactNode; round?: boolean }) => <span className="flex min-w-0 items-center gap-3"><Img n={img} className={cx("size-11", round ? "rounded-full" : "rounded-xl")} /><span className="min-w-0"><span className="block max-w-72 truncate text-sm font-bold">{t}</span>{sub && <span className="block max-w-72 truncate text-[13px] text-sub">{sub}</span>}</span></span>;
export const CsvBtn = ({ on }: { on: () => void }) => <Btn small kind="white" icon={Download} onClick={on}>Export CSV</Btn>;

/** Side panel for details and forms. The native dialog gives us focus trapping and Escape. */
export function Drawer({ open, close, title, sub, footer, children }: { open: boolean; close: () => void; title: ReactNode; sub?: ReactNode; footer?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (open && d && !d.open) d.showModal(); if (!open && d?.open) d.close(); }, [open]);
  return <dialog ref={ref} onClose={close} onClick={(e) => e.target === ref.current && close()} className="m-0 ml-auto h-dvh max-h-none w-full max-w-[520px] bg-transparent p-3 backdrop:bg-[#071236]/45">{open && <div className="slide-in flex h-full flex-col overflow-hidden rounded-[26px] bg-white text-ink"><header className="soft-grad flex items-start justify-between gap-3 p-5"><div><h2 className="text-xl font-extrabold">{title}</h2>{sub && <p className="text-sm text-sub">{sub}</p>}</div><button type="button" aria-label="Close" onClick={close} className="grid size-9 place-items-center rounded-full bg-white"><X size={18} /></button></header><div className="flex-1 space-y-5 overflow-y-auto p-5">{children}</div>{footer && <footer className="flex gap-2 border-t border-line p-4 [&>*]:flex-1">{footer}</footer>}</div>}</dialog>;
}
export const Facts = ({ rows }: { rows: [string, ReactNode][] }) => <dl className="divide-y divide-line rounded-2xl border border-line px-4 text-sm">{rows.map(([a, b]) => <div key={a} className="flex items-center justify-between gap-6 py-3"><dt className="text-sub">{a}</dt><dd className="text-right font-bold">{b}</dd></div>)}</dl>;

let msg = "", timer: ReturnType<typeof setTimeout> | undefined; const subs = new Set<() => void>();
export const toast = (m: string) => { msg = m; subs.forEach((f) => f()); clearTimeout(timer); timer = setTimeout(() => { msg = ""; subs.forEach((f) => f()); }, 2600); };
export function Toasts() { const m = useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => msg, () => ""); return <div role="status" className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center">{m && <span className="rise rounded-full bg-night px-5 py-3 text-sm font-bold text-white shadow-xl">{m}</span>}</div>; }
