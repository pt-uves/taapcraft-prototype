"use client";
import { useState } from "react";
import { Bars } from "@/components/charts";
import { Badge, Btn, Card, CsvBtn, Item, Page, Table, toast } from "@/components/ui";
import { rowsFor, sumBy } from "@/lib/stats";
import { downloadCsv, useStore } from "@/lib/store";
import { fmtDay, gbp, setFee, vert } from "@shared/core.ts";
import { verticals } from "@shared/data.ts";
export default function Fees() {
  const fees = useStore((s) => s.fees), [d, setD] = useState<Record<string, string>>({}), rows = rowsFor(), dirty = Object.entries(d).filter(([k, v]) => v !== "" && +v !== fees[k]), bad = Object.values(d).some((v) => v === "" || +v < 0 || +v > 40);
  return <Page title="Fees and ledger" sub="Set what TaapCraft keeps in each area. New orders use the new fee. Past orders don't change." actions={<><CsvBtn on={() => downloadCsv("ledger", [["Order", "Date", "Seller", "Item", "Sale", "Fee %", "Fee", "Seller gets", "Money"], ...rows.map((r) => [r.orderId, r.at.slice(0, 10), r.seller, r.title, r.gross, r.feePct, r.fee, r.net, r.funds])])} /><Btn small disabled={!dirty.length || bad} onClick={() => { dirty.forEach(([k, v]) => setFee(k, +v)); toast(`${dirty.length} fee${dirty.length > 1 ? "s" : ""} changed`); setD({}); }}>Save changes</Btn></>}>
    <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]"><Card title="Fee by area" sub="Example percentages, to be agreed"><div className="grid gap-2 sm:grid-cols-2">{verticals.filter((v) => v.supply !== "soon").map((v) => <label key={v.key} className="flex items-center gap-3 rounded-2xl bg-paper p-2.5 px-4"><span className="flex-1 text-sm font-bold">{v.name}</span><input type="number" min="0" max="40" step="0.5" value={d[v.key] ?? fees[v.key]} onChange={(e) => setD({ ...d, [v.key]: e.target.value })} className="h-10 w-18 rounded-xl border border-line bg-white px-2 text-right font-bold outline-none focus:border-grape" /><span className="text-sub">%</span></label>)}</div>{bad && <p className="mt-3 text-sm font-semibold text-[#b3122f]">Fees must be between 0 and 40%.</p>}</Card>
      <Card title="Fees earned by area"><Bars data={sumBy(rows, (r) => vert(r.v)?.name ?? r.v, (r) => r.fee).slice(0, 8)} fmt={(n) => gbp(n)} /></Card></div>
    <Card title="Ledger" sub="One line for every item sold" pad={false}><Table rows={rows} id={(r) => r.id} empty="No sales yet." cols={[{ h: "Item", cell: (r) => <Item img={r.img} t={r.title} sub={r.orderId} /> }, { h: "Seller", cell: (r) => r.seller }, { h: "Date", cell: (r) => fmtDay(r.at) }, { h: "Sale", right: true, cell: (r) => gbp(r.gross) }, { h: "TaapCraft fee", right: true, cell: (r) => <><b>{gbp(r.fee)}</b><span className="text-sub"> {r.feePct}%</span></> }, { h: "Seller gets", right: true, cell: (r) => gbp(r.net) }, { h: "Money", cell: (r) => <Badge>{r.funds}</Badge> }]} /></Card></Page>;
}
