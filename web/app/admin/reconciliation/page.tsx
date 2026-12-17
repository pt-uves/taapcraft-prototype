"use client";
import { useState } from "react";
import { Badge, Btn, Card, Drawer, Facts, Page, Table, toast } from "@/components/ui";
import { useStore } from "@/lib/store";
import { fmtDay, gbp, resolveRecon } from "@shared/core.ts";
export default function Recon() {
  const rs = useStore((s) => s.recon), [id, setId] = useState<string | null>(null), r = rs.find((x) => x.id === id), open = rs.filter((x) => !x.resolved).length;
  return <Page title="Reconciliation" sub="Every night we compare our records with each partner's report"><div className={`rounded-[22px] p-5 font-bold ${open ? "bg-[#fff0dc] text-[#6b3200]" : "bg-[#dcfbe6] text-[#0b6b36]"}`}>{open ? `${open} report${open > 1 ? "s don't" : " doesn't"} match. Open to see the difference.` : "Everything matches."}</div>
    <Card pad={false}><Table rows={rs} id={(x) => x.id} onRow={(x) => setId(x.id)} empty="No reports yet." cols={[{ h: "Source", cell: (x) => <b>{x.source}</b> }, { h: "Day", cell: (x) => fmtDay(x.at) }, { h: "Our records", right: true, cell: (x) => gbp(x.ours) }, { h: "Their report", right: true, cell: (x) => gbp(x.theirs) }, { h: "Difference", right: true, cell: (x) => <b>{gbp(Math.abs(x.ours - x.theirs))}</b> }, { h: "Status", cell: (x) => <Badge>{x.ours === x.theirs ? "Matched" : x.resolved ? "Resolved" : "Mismatch"}</Badge> }]} /></Card>
    <Drawer open={!!r} close={() => setId(null)} title={r?.source} sub={r && fmtDay(r.at)} footer={r && !r.resolved ? <Btn onClick={() => { resolveRecon(r.id); toast("Marked as resolved"); }}>Mark as resolved</Btn> : undefined}>{r && <><Facts rows={[["Our records", gbp(r.ours)], ["Their report", gbp(r.theirs)], ["Difference", gbp(Math.abs(r.ours - r.theirs))]]} /><p className="rounded-2xl bg-paper p-4 text-[15px]">{r.ours === r.theirs ? "Both sides agree. Nothing to do." : r.resolved ? "This difference was checked and closed." : "Most likely cause: a sale or refund made close to midnight, so it lands in tomorrow's report. Check the partner's report, then mark it as resolved."}</p></>}</Drawer></Page>;
}
