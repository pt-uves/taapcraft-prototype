"use client";
import { useState } from "react";
import { Avatar, Badge, Bot, Btn, Img, Page, Tabs, toast } from "@/components/ui";
import { useStore } from "@/lib/store";
import { ago, moderate } from "@shared/core.ts";
import { people } from "@shared/data.ts";
export default function Moderation() {
  const posts = useStore((s) => s.posts), [t, setT] = useState("Reported"), rows = posts.filter((p) => p.status === t);
  return <Page title="Moderation" sub="AI checks every post first. Anything it or a user flags comes here for a person to decide."><Tabs items={["Reported", "Live", "Removed"]} val={t} on={setT} count={(k) => (k === "Reported" ? posts.filter((p) => p.status === k).length : 0)} />
    {rows.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{rows.map((p) => { const u = people[p.by]; return <article key={p.id} className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-card"><Img n={p.img} className="h-48 w-full" /><div className="flex flex-1 flex-col gap-3 p-5"><div className="flex items-center gap-3"><Avatar n={u.img} /><span className="flex-1"><b className="block text-sm">{u.name}</b><span className="text-[13px] text-sub">{p.reel ? "Reel" : "Post"}, {ago(p.at)}</span></span><Badge>{p.status}</Badge></div><p className="flex-1 text-[15px]">{p.text}</p>{p.reason && t !== "Live" && <p className="rounded-2xl bg-[#fff0dc] p-3 text-sm font-semibold text-[#6b3200]">{p.reason}</p>}<div className="flex gap-2">{p.status !== "Live" && <Btn small kind="ghost" className="flex-1" onClick={() => { moderate(p.id, true); toast("Post is live"); }}>{p.status === "Reported" ? "Keep it" : "Put it back"}</Btn>}{p.status !== "Removed" && <Btn small kind="danger" className="flex-1" onClick={() => { moderate(p.id, false); toast("Removed from the app"); }}>Remove</Btn>}</div></div></article>; })}</div> : <div className="flex flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-16 text-center"><Bot size={80} /><p className="text-lg font-bold">{t === "Reported" ? "The queue is clear" : "Nothing here"}</p></div>}</Page>;
}
