"use client";
import { Printer } from "lucide-react";
import { useState } from "react";
import { Badge, Btn, Drawer, Facts, Item, Table, cx, toast } from "@/components/ui";
import { useStore } from "@/lib/store";
import { advance, cancelItem, decideRefund, fmtDay, fmtTime, gbp, isShipped, nextLabel, nextStatus, type LedgerRow } from "@shared/core.ts";

const label = (r: LedgerRow) => (r.status === "Placed" ? "New" : r.status);
const act = (r: LedgerRow) => { const t = nextLabel(r); advance(r.orderId, r.id); toast(t === "Accept" ? "Accepted. The customer knows." : t.startsWith("Create") ? "ShipStation label created. Customer has the tracking." : t.startsWith("Mark") ? `Done. ${gbp(r.net)} is ready to withdraw.` : "Customer updated"); };

export function OrderTable({ rows, empty }: { rows: LedgerRow[]; empty: string }) {
  const [id, setId] = useState<string | null>(null);
  return <><Table rows={rows} id={(r) => r.id} onRow={(r) => setId(r.id)} empty={empty} cols={[
    { h: "Item", cell: (r) => <Item img={r.img} t={`${r.title}${r.qty > 1 ? ` x${r.qty}` : ""}`} sub={r.date ? `${fmtDay(r.date)}, ${fmtTime(r.date)}` : r.option} /> },
    { h: "Order", cell: (r) => <><b>{r.orderId}</b><span className="block text-[13px] text-sub">{r.customer}</span></> },
    { h: "You get", right: true, cell: (r) => <><b>{gbp(r.net)}</b><span className="block text-[13px] text-sub">{gbp(r.gross)} less {r.feePct}%</span></> },
    { h: "Status", cell: (r) => <Badge>{label(r)}</Badge> },
    { h: "", right: true, cell: (r) => r.status === "Refund requested" ? <Btn small kind="ghost">Review refund</Btn> : nextStatus(r) ? <Btn small kind={r.status === "Placed" ? "cta" : "ghost"} onClick={(e) => { e.stopPropagation(); act(r); }}>{nextLabel(r)}</Btn> : null }]} />
    <OrderDrawer id={id} rows={rows} close={() => setId(null)} /></>;
}
function OrderDrawer({ id, rows, close }: { id: string | null; rows: LedgerRow[]; close: () => void }) {
  const orders = useStore((s) => s.orders), [last, setLast] = useState<LedgerRow>();
  const live = rows.find((x) => x.id === id); if (live && live !== last && JSON.stringify(live) !== JSON.stringify(last)) setLast(live);
  // After an action the row can leave the filtered list, so fall back to the order itself.
  const item = orders.flatMap((o) => o.items).find((i) => i.id === id), r = item && last ? { ...last, ...item } : undefined, o = orders.find((x) => x.items.some((i) => i.id === id));
  if (!r || !o) return <Drawer open={false} close={close} title=""><span /></Drawer>;
  const steps = isShipped(r) ? ["Placed", "Confirmed", "In progress", "Dispatched", "Completed"] : ["Placed", "Confirmed", "Completed"], at = steps.indexOf(r.status === "Refund requested" ? r.prev ?? "Confirmed" : r.status), next = nextStatus(r);
  return <Drawer open close={close} title={r.title} sub={`${o.id}, ${fmtDay(o.at)}`} footer={r.status === "Refund requested" ? <><Btn kind="ghost" onClick={() => { decideRefund(o.id, r.id, false); toast("Refund declined"); }}>Decline</Btn><Btn kind="danger" onClick={() => { decideRefund(o.id, r.id, true); toast("Refunded to the customer"); }}>Refund {gbp(r.gross)}</Btn></> : next ? <>{["Placed", "Confirmed"].includes(r.status) && <Btn kind="danger" onClick={() => { cancelItem(o.id, r.id); toast("Cancelled and refunded"); }}>Cancel and refund</Btn>}<Btn onClick={() => act(r)}>{nextLabel(r)}</Btn></> : undefined}>
    <div className="flex items-center justify-between"><Item img={r.img} t={`${r.qty} x ${r.title}`} sub={r.option} /><Badge>{label(r)}</Badge></div>
    {at >= 0 && <ol className="flex">{steps.map((x, i) => <li key={x} className="flex-1 text-center text-xs font-semibold"><span className={cx("mb-2 block h-1.5", i <= at ? "bg-teal" : "bg-lilac", !i && "rounded-l", i === steps.length - 1 && "rounded-r")} /><span className={i <= at ? "" : "text-sub"}>{x === "In progress" ? "Packing" : x}</span></li>)}</ol>}
    <Facts rows={[["Customer", o.customer], ...(isShipped(r) ? [["Deliver to", o.address] as [string, string]] : []), ...(r.date ? [["Booked for", `${fmtDay(r.date)}, ${fmtTime(r.date)}`] as [string, string]] : []), ["Paid with", o.payment], ["Sale", gbp(r.gross)], [`TaapCraft fee (${r.feePct}%)`, `-${gbp(r.fee)}`], ["You get", gbp(r.net)], ["Money", <Badge key="f">{r.funds}</Badge>]]} />
    {r.tracking && <div className="print-area rounded-2xl border-2 border-dashed border-ink/30 bg-white p-5"><div className="flex justify-between"><b className="text-lg">ShipStation</b><b>48H</b></div><p className="mt-3 text-sm font-semibold">{o.customer}<br />{o.address}</p><div aria-hidden className="mt-4 h-14 bg-[repeating-linear-gradient(90deg,#000_0_2px,#fff_2px_5px,#000_5px_9px,#fff_9px_11px,#000_11px_12px,#fff_12px_16px)]" /><p className="mt-1 text-center text-sm font-bold tracking-widest">{r.tracking}</p></div>}
    {r.tracking && <Btn kind="ghost" icon={Printer} className="w-full" onClick={() => window.print()}>Print label</Btn>}
  </Drawer>;
}
