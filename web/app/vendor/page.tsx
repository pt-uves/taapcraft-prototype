"use client";
import { Eye, Lock, Package, Wallet } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Columns } from "@/components/charts";
import { Hero } from "@/components/shell";
import { Btn, Card, Img, Stat } from "@/components/ui";
import { byDay, isOpen, rowsFor } from "@/lib/stats";
import { useStore, useVendor } from "@/lib/store";
import { gbp, money } from "@shared/core.ts";
import { OrderTable } from "./orders/table";

export default function Dashboard() {
  const v = useVendor(), s = useStore((x) => x), router = useRouter(), m = money(v.id), rows = rowsFor(v.id), open = rows.filter(isOpen), fresh = open.filter((r) => r.status === "Placed").length, ls = s.listings.filter((l) => l.sellerId === v.id), q = s.quotes.filter((x) => x.sellerId === v.id && x.status === "New").length, h = new Date().getHours();
  return <div className="space-y-5"><Hero title={`Good ${h < 12 ? "morning" : h < 18 ? "afternoon" : "evening"}, ${v.owner.split(" ")[0]}`} sub={fresh || q ? `You have ${[fresh && `${fresh} new order${fresh > 1 ? "s" : ""}`, q && `${q} quote request${q > 1 ? "s" : ""}`].filter(Boolean).join(" and ")} waiting.` : "You're all caught up. New orders will show up here."}><Btn kind="white" onClick={() => router.push(fresh || !q ? "/vendor/orders" : "/vendor/quotes")}>{fresh || !q ? "See orders" : "Answer quotes"}</Btn></Hero>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat icon={Wallet} tone="green" label="Ready to withdraw" value={gbp(m.available)} onClick={() => router.push("/vendor/payouts")} /><Stat icon={Lock} tone="amber" label="Held until delivery" value={gbp(m.held)} onClick={() => router.push("/vendor/payouts")} /><Stat icon={Package} label="Open orders" value={open.length} onClick={() => router.push("/vendor/orders")} /><Stat icon={Eye} tone="blue" label="Listing views" value={ls.reduce((a, l) => a + (l.views ?? 0), 0).toLocaleString("en-GB")} onClick={() => router.push("/vendor/reports")} /></div>
    <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr]"><Card title="Sales" sub="Last 14 days, before fees"><Columns name="Sales" data={byDay(rows, 14)} fmt={(n) => gbp(n, 0)} /></Card>
      <Card title="Top listings" action={<Link href="/vendor/listings" className="text-sm font-bold text-link">View all</Link>}><ul className="space-y-3">{[...ls].sort((a, b) => (b.sales ?? 0) - (a.sales ?? 0)).slice(0, 4).map((l) => <li key={l.id} className="flex items-center gap-3"><Img n={l.img} className="h-14 w-18 rounded-xl" /><span className="min-w-0 flex-1"><b className="block truncate">{l.title}</b><span className="text-[13px] text-sub">{l.sales} sold, {l.views} views</span></span><b>{gbp(l.price)}</b></li>)}{!ls.length && <li className="text-sub">Add your first listing to start selling.</li>}</ul></Card></div>
    <Card title="Needs your attention" pad={false}><OrderTable rows={open.slice(0, 6)} empty="Nothing to do right now. New orders land here." /></Card></div>;
}
