"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Badge, Btn, Card, Page, cx } from "@/components/ui";
import { rowsFor } from "@/lib/stats";
import { useStore, useVendor } from "@/lib/store";
import { fmtTime } from "@shared/core.ts";
import { OrderTable } from "../orders/table";
export default function Bookings() {
  const v = useVendor(); useStore((s) => s.orders); const [w, setW] = useState(0), all = rowsFor(v.id).filter((r) => r.date), live = all.filter((r) => ["Placed", "Confirmed", "Refund requested"].includes(r.status));
  const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7) + w * 7); const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(d.getDate() + i); return d; });
  return <Page title="Bookings" sub="Your week at a glance" actions={<><Btn small kind="white" aria-label="Previous week" onClick={() => setW(w - 1)}><ChevronLeft size={17} /></Btn><Btn small kind="white" onClick={() => setW(0)}>This week</Btn><Btn small kind="white" aria-label="Next week" onClick={() => setW(w + 1)}><ChevronRight size={17} /></Btn></>}>
    <div className="overflow-x-auto"><div className="grid min-w-[840px] grid-cols-7 overflow-hidden rounded-[22px] border border-line bg-white shadow-card">{days.map((d) => { const today = d.toDateString() === new Date().toDateString(), b = all.filter((r) => new Date(r.date!).toDateString() === d.toDateString() && !["Cancelled", "Refunded"].includes(r.status)); return <div key={d.toDateString()} className="min-h-64 border-l border-line p-2.5 first:border-0"><div className={cx("mb-3 rounded-xl py-2 text-center", today && "aqua-grad")}><span className="block text-xs font-semibold text-sub">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span><b className="text-lg">{d.getDate()}</b></div><div className="space-y-2">{b.map((r) => <div key={r.id} className={cx("rounded-xl border-l-4 p-2.5 text-[13px]", r.status === "Placed" ? "border-[#d97706] bg-[#fff0dc]" : "border-grape bg-violet")}><b className="block">{fmtTime(r.date!)}</b><span className="block font-semibold">{r.title}{r.qty > 1 && ` x${r.qty}`}</span><span className="text-sub">{r.customer}</span></div>)}</div></div>; })}</div></div>
    <Card title="Upcoming" action={<Badge tone="purple">{`${live.length} booked`}</Badge>} pad={false}><OrderTable rows={live} empty="No bookings yet. When someone books a class or service it lands here and in their calendar." /></Card></Page>;
}
