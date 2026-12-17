"use client";
import { Landmark } from "lucide-react";
import { Badge, Btn, Card, CsvBtn, Item, Page, Table, toast } from "@/components/ui";
import { rowsFor } from "@/lib/stats";
import { downloadCsv, useStore, useVendor } from "@/lib/store";
import { fmtDay, gbp, money, withdraw } from "@shared/core.ts";
export default function Payouts() {
  const v = useVendor(); useStore((s) => s.orders); const m = money(v.id), rows = rowsFor(v.id);
  return <Page title="Payouts" sub="Ryft holds each payment until the order is delivered, then releases it to you." actions={<CsvBtn on={() => downloadCsv("payouts", [["Order", "Date", "Item", "Sale", "Fee", "You get", "Money"], ...rows.map((r) => [r.orderId, r.at.slice(0, 10), r.title, r.gross, r.fee, r.net, r.funds])])} />}>
    <section className="hero-grad flex flex-wrap items-center justify-between gap-6 rounded-[28px] p-7 text-white"><div><p className="text-[#dfe6ff]">Ready to withdraw</p><p className="text-[44px] font-extrabold leading-tight">{gbp(m.available)}</p><p className="flex items-center gap-2 text-sm text-[#dfe6ff]"><Landmark size={16} /> Bank account ending 8841</p></div><Btn kind="white" disabled={m.available <= 0} onClick={() => { withdraw(v.id); toast("On its way to your bank"); }}>Withdraw now</Btn></section>
    <div className="grid gap-4 sm:grid-cols-3">{([["Held until delivery", m.held], ["Paid out so far", m.paidOut], ["TaapCraft fees", m.fees]] as const).map(([t, n]) => <div key={t} className="rounded-[22px] border border-line bg-white p-5 shadow-card"><p className="text-[13px] font-semibold text-sub">{t}</p><p className="text-2xl font-extrabold">{gbp(n)}</p></div>)}</div>
    <Card title="Every sale" pad={false}><Table rows={rows} id={(r) => r.id} empty="Your sales will be listed here." cols={[{ h: "Item", cell: (r) => <Item img={r.img} t={r.title} sub={r.orderId} /> }, { h: "Date", cell: (r) => fmtDay(r.at) }, { h: "Sale", right: true, cell: (r) => gbp(r.gross) }, { h: "Fee", right: true, cell: (r) => <span className="text-sub">-{gbp(r.fee)}</span> }, { h: "You get", right: true, cell: (r) => <b>{gbp(r.net)}</b> }, { h: "Money", cell: (r) => <Badge>{r.funds}</Badge> }]} /></Card></Page>;
}
