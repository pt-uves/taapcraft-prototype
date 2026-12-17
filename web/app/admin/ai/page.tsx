"use client";
import { Bars } from "@/components/charts";
import { Badge, Card, Page } from "@/components/ui";
import { useStore } from "@/lib/store";
import { gbp, set } from "@shared/core.ts";
const spent: Record<string, number> = { "AskTaapi chat": 38.4, "Mind & Manifestation": 13.1, "AI Stylists": 4.2, "Group chat": 5.6, "Spending insights": 2.9 };
export default function Ai() {
  const b = useStore((s) => s.aiBudget), total = Object.values(spent).reduce((a, x) => a + x, 0), cap = Object.values(b).reduce((a, x) => a + x, 0);
  return <Page title="AI cost" sub="Example figures. Each feature has its own daily limit, so one busy feature can't use up the rest."><div className="grid gap-4 sm:grid-cols-3">{[["Spent today", gbp(total)], ["Daily limit", gbp(cap, 0)], ["Per active user", gbp(total / 3120, 3)]].map(([a, x]) => <div key={a} className="rounded-[22px] border border-line bg-white p-5 shadow-card"><p className="text-[13px] font-semibold text-sub">{a}</p><p className="text-[28px] font-extrabold">{x}</p></div>)}</div>
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]"><Card title="Daily limits" sub="At 100% the feature switches to a lighter model until midnight"><ul className="space-y-5">{Object.entries(b).map(([k, n]) => { const p = Math.round((spent[k] / n) * 100), st = p >= 100 ? "Limit reached" : p >= 80 ? "Close to limit" : "Healthy"; return <li key={k}><div className="flex items-center gap-3"><b className="flex-1">{k}</b><Badge tone={p >= 100 ? "red" : p >= 80 ? "amber" : "green"}>{st}</Badge><span className="w-32 text-right text-sm"><b>{gbp(spent[k])}</b> of {gbp(n, 0)}</span></div><div className="mt-2 h-2.5 overflow-hidden rounded bg-lilac"><div className="h-full rounded" style={{ width: `${Math.min(100, p)}%`, background: "#0284c7" }} /></div><input type="range" aria-label={`Daily limit for ${k}`} min="2" max="120" value={n} onChange={(e) => set((s) => ({ aiBudget: { ...s.aiBudget, [k]: +e.target.value } }))} className="mt-2 w-full accent-[#7c2df0]" /></li>; })}</ul></Card><Card title="Spent today by feature"><Bars data={Object.entries(spent).map(([label, value]) => ({ label, value }))} fmt={(n) => gbp(n)} /></Card></div></Page>;
}
