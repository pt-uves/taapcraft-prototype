// "AskTaapi About This Post": suggested questions answered from what the creator tagged.
import { useState } from "react";
import { View } from "react-native";
import { Bot, Btn, C, Card, Icon, LRow, Row, Sheet, T, go } from "./ui";
import { byId, gbp, visible, type Post } from "@shared/core.ts";
import { verticals } from "@shared/data.ts";
export function AskPost({ p, open, close }: { p: Post; open: boolean; close: () => void }) {
  const [a, setA] = useState<{ q: string; text: string; ids: string[] } | null>(null), tags = p.tags.map((t) => byId(t)).filter((l) => !!l), first = tags[0], sum = tags.reduce((x, l) => x + l.price, 0);
  const alike = visible().filter((l) => first && l.id !== first.id && l.v === first.v && (l.cat === first.cat || l.v === "pets")).slice(0, 3).map((l) => l.id);
  const qs: [string, string, () => typeof a][] = first ? [
    ["sparkles", `Where is the ${first.title.toLowerCase()} from?`, () => ({ q: "", text: `It's the ${first.title} from ${first.seller}. You can buy or book it here.`, ids: tags.map((l) => l.id) })],
    ["location", `Find similar near me`, () => ({ q: "", text: alike.length ? "These are the closest matches." : `Nothing similar in ${verticals.find((v) => v.key === first.v)!.name} right now.`, ids: alike })],
    ["calculator", tags.length > 1 ? "What's the total cost?" : "How much does it cost?", () => ({ q: "", text: `${tags.map((l) => `${l.title} ${gbp(l.price, 0)}`).join(", ")}.${tags.length > 1 ? ` ${gbp(sum, 0)} altogether.` : ""}`, ids: [] })]] : [
    ["sparkles", "What's this place?", () => ({ q: "", text: `${p.place ? `The post is tagged in ${p.place}. ` : ""}The creator hasn't linked a business yet, so I can ask them for you.`, ids: [] })],
    ["location", "Find something similar near me", () => ({ q: "", text: "Here's what people are booking nearby.", ids: ["eye", "bowling", "cafe-brunch"] })], ["people", "Plan it with friends", () => { close(); go("/join-new"); return null; }]];
  return <Sheet open={open} close={() => { setA(null); close(); }} title="AskTaapi about this post">{!a ? qs.map(([i, q, f]) => <Card key={q} on={() => { const r = f(); if (r) setA({ ...r, q }); }}><Row g={11}><Icon n={i} s={19} c={C.purple} /><T s={15} w={700} style={{ flex: 1 }}>{q}</T><Icon n="chevron-forward" s={17} /></Row></Card>) : <><Row g={10} style={{ alignItems: "flex-start" }}><Bot s={40} /><T s={15.5} style={{ flex: 1, lineHeight: 22 }}>{a.text}</T></Row>{a.ids.map((i) => <LRow key={i} l={byId(i)!} />)}<Btn kind="ghost" t="Ask something else" on={() => setA(null)} /></>}<View><Btn kind="blue" icon="chatbubble-ellipses-outline" t="Open full chat" on={() => { close(); go(`/chat-ai?q=${first ? first.title : "find us something fun for Saturday"}`); }} /></View></Sheet>;
}
