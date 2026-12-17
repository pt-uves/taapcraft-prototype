"use client";
import { useState } from "react";
import { Card, CsvBtn, Page, SearchBox, Tabs } from "@/components/ui";
import { rowsFor } from "@/lib/stats";
import { downloadCsv, useStore, useVendor } from "@/lib/store";
import { OrderTable } from "./table";
const groups: Record<string, string[]> = { "To do": ["Placed", "Confirmed", "In progress"], Dispatched: ["Dispatched"], Refunds: ["Refund requested"], Completed: ["Completed"], Closed: ["Cancelled", "Refunded"] };
export default function Orders() {
  const v = useVendor(); useStore((s) => s.orders); const [t, setT] = useState("To do"), [q, setQ] = useState(""), all = rowsFor(v.id), inTab = (k: string) => all.filter((r) => k === "All" || groups[k].includes(r.status)), rows = inTab(t).filter((r) => `${r.orderId} ${r.customer} ${r.title}`.toLowerCase().includes(q.toLowerCase()));
  return <Page title="Orders" sub="Accept, pack and ship. Money is released when the customer has their order." actions={<CsvBtn on={() => downloadCsv("orders", [["Order", "Date", "Customer", "Item", "Qty", "Status", "Sale", "Fee", "You get"], ...rows.map((r) => [r.orderId, r.at.slice(0, 10), r.customer, r.title, r.qty, r.status, r.gross, r.fee, r.net])])} />}>
    <div className="flex flex-wrap items-center justify-between gap-3"><Tabs items={[...Object.keys(groups), "All"]} val={t} on={setT} count={(k) => (["To do", "Dispatched", "Refunds"].includes(k) ? inTab(k).length : 0)} /><SearchBox val={q} on={setQ} ph="Order, customer or item" /></div>
    <Card pad={false}><OrderTable key={t} rows={rows} empty={q ? "No orders match that search." : "Nothing in this tab."} /></Card></Page>;
}
