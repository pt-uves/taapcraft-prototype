"use client";
import { useState } from "react";
import { Bars, Columns } from "@/components/charts";
import { Bot, Card, CsvBtn, Page, Tabs } from "@/components/ui";
import { byDay, rowsFor, sumBy } from "@/lib/stats";
import { downloadCsv, useStore, useVendor } from "@/lib/store";
import { gbp } from "@shared/core.ts";
export default function Reports() {
  const v = useVendor(), ls = useStore((s) => s.listings).filter((l) => l.sellerId === v.id), [t, setT] = useState("Last 30 days"), n = +t.replace(/\D/g, ""), rows = rowsFor(v.id).filter((r) => Date.now() - +new Date(r.at) < n * 864e5), days = byDay(rows, n), total = days.reduce((a, d) => a + d.value, 0), live = rows.filter((r) => r.funds !== "Refunded"), orders = new Set(live.map((r) => r.orderId)).size, top = [...ls].sort((a, b) => (b.views ?? 0) - (a.views ?? 0))[0], customers = new Set(live.map((r) => r.customer)).size;
  return <Page title="Reports" sub="Built from your live orders" actions={<CsvBtn on={() => downloadCsv("sales-by-day", [["Day", "Sales"], ...days.map((d) => [d.label, d.value])])} />}><Tabs items={["Last 7 days", "Last 14 days", "Last 30 days"]} val={t} on={setT} />
    <div className="grid gap-4 sm:grid-cols-4">{[["Sales", gbp(total)], ["Orders", orders], ["Average order", gbp(orders ? total / orders : 0)], ["Customers", customers]].map(([a, b]) => <div key={a} className="rounded-[22px] border border-line bg-white p-5 shadow-card"><p className="text-[13px] font-semibold text-sub">{a}</p><p className="text-2xl font-extrabold">{b}</p></div>)}</div>
    <Card title="Sales by day" sub="Before fees, refunds left out"><Columns name="Sales" data={days} fmt={(x) => gbp(x, 0)} h={230} /></Card>
    <div className="grid gap-5 lg:grid-cols-2"><Card title="What sells">{live.length ? <Bars data={sumBy(rows, (r) => r.title).slice(0, 6)} fmt={(x) => gbp(x, 0)} /> : <p className="text-sub">No sales in this period.</p>}</Card><Card title="What people look at"><Bars data={[...ls].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, 6).map((l) => ({ label: l.title, value: l.views ?? 0 }))} fmt={(x) => `${x} views`} /></Card></div>
    {top && <section className="soft-grad flex items-center gap-4 rounded-[22px] p-5"><Bot size={60} /><p className="text-[15px]"><b>Taapi's tip:</b> {top.title} gets the most views. Tag it in a reel from the app so people can buy from the video.</p></section>}</Page>;
}
