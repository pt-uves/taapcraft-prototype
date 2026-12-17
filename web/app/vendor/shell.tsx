"use client";
import { BarChart3, Bell, CalendarDays, FileText, LayoutDashboard, Package, Plus, Store, Tag, Wallet } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Gate, Shell } from "@/components/shell";
import { Avatar, Badge, Bot, Btn, Drawer, Toasts } from "@/components/ui";
import { setVendorId, useStore, useVendor } from "@/lib/store";
import { ago, ledger, set } from "@shared/core.ts";

export const VendorShell = ({ children }: { children: ReactNode }) => <Gate>{() => <Inner>{children}</Inner>}</Gate>;
function Inner({ children }: { children: ReactNode }) {
  const v = useVendor(), s = useStore((x) => x), path = usePathname(), router = useRouter(), [bell, setBell] = useState(false);
  if (path === "/vendor/join") return <>{children}<Toasts /></>;
  const rows = ledger(v.id), notes = v.id === "v-bakery" ? s.notes.filter((n) => n.to === "vendor") : [], unread = notes.filter((n) => !n.read).length;
  const openBell = () => { setBell(true); set((x) => ({ notes: x.notes.map((n) => (n.to === "vendor" ? { ...n, read: true } : n)) })); };
  return <Shell label="Vendor portal" nav={[
    { href: "/vendor", t: "Dashboard", icon: LayoutDashboard },
    { href: "/vendor/orders", t: "Orders", icon: Package, n: rows.filter((r) => ["Placed", "Confirmed", "In progress"].includes(r.status)).length },
    { href: "/vendor/bookings", t: "Bookings", icon: CalendarDays, n: rows.filter((r) => r.date && r.status === "Placed").length },
    { href: "/vendor/quotes", t: "Quotes", icon: FileText, n: s.quotes.filter((q) => q.sellerId === v.id && q.status === "New").length },
    { href: "/vendor/listings", t: "Listings", icon: Tag },
    { href: "/vendor/payouts", t: "Payouts", icon: Wallet },
    { href: "/vendor/reports", t: "Reports", icon: BarChart3 },
    { href: "/vendor/business", t: "My business", icon: Store }]}
    side={<div className="soft-grad space-y-3 rounded-[20px] p-4"><Bot size={44} /><p className="text-sm font-semibold">Selling from your phone? The same account works in the TaapCraft app.</p><Link href="/vendor/join" className="text-sm font-bold text-[#6420c9]">Register another business</Link></div>}
    top={<><label className="flex min-w-0 items-center gap-2.5"><Avatar n={v.img} /><span className="sr-only">Business</span><select value={v.id} onChange={(e) => { setVendorId(e.target.value); router.push("/vendor"); }} className="min-w-0 max-w-56 text-ellipsis rounded-xl bg-transparent py-2 pr-2 text-[15px] font-extrabold outline-none">{s.vendors.filter((x) => x.status !== "Rejected").map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label><span className="hidden sm:block"><Badge>{v.status}</Badge></span><span className="flex-1" />{v.status === "Verified" && <Btn small icon={Plus} aria-label="Add listing" onClick={() => router.push("/vendor/listings?new=1")}><span className="hidden sm:inline">Add listing</span></Btn>}<button type="button" aria-label={`Notifications, ${unread} new`} onClick={openBell} className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line"><Bell size={19} />{unread > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#d11a3a] text-[11px] font-bold text-white">{unread}</span>}</button></>}>
    {v.status === "Verified" || path === "/vendor/business" ? children : <Waiting />}
    <Drawer open={bell} close={() => setBell(false)} title="Notifications">{notes.length ? notes.map((n) => <Link key={n.id} href={n.href} onClick={() => setBell(false)} className="block rounded-2xl border border-line p-4 hover:bg-paper"><span className="flex justify-between gap-3"><b>{n.title}</b><span className="text-sm text-sub">{ago(n.at)}</span></span><span className="text-sm text-sub">{n.body}</span></Link>) : <p className="text-sub">Nothing new. We'll tell you here when an order or quote comes in.</p>}</Drawer>
  </Shell>;
}
function Waiting() {
  const v = useVendor(), sus = v.status === "Suspended";
  return <div className="mx-auto max-w-xl rounded-[28px] border border-line bg-white p-10 text-center shadow-card"><div className="flex justify-center"><Bot size={120} full /></div><h1 className="mt-4 text-[26px] font-extrabold">{sus ? "Your shop is paused" : "We're checking your details"}</h1><p className="mt-2 text-[15px] text-sub">{sus ? "Customers can't see your listings right now. Our team has emailed you the reason." : `Ryft is verifying ${v.name}. This usually takes less than a day. Your portal opens as soon as it's done.`}</p>{!sus && <ol className="mt-7 space-y-3 text-left text-[15px]">{[["Application received", 1], ["Identity and business check", 0], ["Bank account check", 0], ["Ready to sell", 0]].map(([t, d], i) => <li key={t as string} className="flex items-center gap-3 rounded-2xl bg-paper p-3.5 font-semibold"><span className={d ? "grid size-7 place-items-center rounded-full bg-teal text-sm text-white" : "grid size-7 place-items-center rounded-full bg-lilac text-sm text-sub"}>{d ? "✓" : i + 1}</span>{t}</li>)}</ol>}</div>;
}
