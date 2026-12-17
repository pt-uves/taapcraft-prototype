import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Bot, Btn, C, Card, Field, HScroll, Icon, Img, Qty, Row, Section, T, Tap, go, toast } from "@/ui";
import { Banner, Page } from "@/parts";
import { planOf, plans } from "@/trip";
import { price } from "@shared/core.ts";
export default function Planner() {
  const q = useLocalSearchParams<{ k?: string }>(), start = planOf(q.k ?? "santorini"), [k, setK] = useState(start.key), p = planOf(k), [t, setT] = useState(start.prompt), [from, setFrom] = useState(start.from), [to, setTo] = useState(start.to), [n, setN] = useState(2);
  const pick = (key: string) => { const x = planOf(key); setK(key); setT(x.prompt); setFrom(x.from); setTo(x.to); };
  return <Page><Banner img={p.img} icon="map" t="Let's plan it together" sub="Tell Taapi the idea. It finds the route, the stays and the price." h={140} />
    <Card style={{ gap: 12 }}><Row g={11} style={{ alignItems: "flex-start" }}><Img n={p.img} style={{ width: 70, height: 70, borderRadius: 14 }} /><View style={{ flex: 1 }}><Field multiline accessibilityLabel="Describe your trip" value={t} onChangeText={setT} /></View></Row><Row><Btn small kind="ghost" icon="image-outline" t="Add photo" style={{ flex: 1 }} on={() => toast("Photo added. Taapi will match the place.")} /><Btn small kind="ghost" icon="mic-outline" t="Speak" style={{ flex: 1 }} on={() => go("/chat-ai?voice=1")} /></Row>
      <Row><Field label="From" value={from} onChangeText={setFrom} style={{ flex: 1 }} /><Field label="To" value={to} onChangeText={setTo} style={{ flex: 1 }} /></Row><Row style={{ justifyContent: "space-between" }}><T s={15} w={700}>Travellers</T><Qty q={n} max={8} on={(x) => x > 0 && setN(x)} /></Row>
      <Btn kind="blue" icon="sparkles" t="Plan with Ask Taapi" disabled={!t.trim()} on={() => { const hit = plans.find((x) => t.toLowerCase().includes(x.key)); if (/barcelona|friends|group/i.test(t) && !hit) go("/group"); else go(`/travel/compare?k=${(hit ?? p).key}`); }} /></Card>
    <Section t="Ideas to start from"><HScroll>{plans.map((x) => <Tap key={x.key} on={() => pick(x.key)} label={x.name} style={{ width: 210, borderRadius: 20, backgroundColor: "#fff", borderWidth: 2, borderColor: k === x.key ? C.teal : C.line, padding: 11, gap: 6 }}><Img n={x.img} style={{ width: "100%", height: 92, borderRadius: 14 }} /><T s={15} w={800}>{x.name}, {x.nights} nights</T><T s={12.5} c={C.sub}>From {price(x.pkg.price)} {x.pkg.unit}</T></Tap>)}</HScroll></Section>
    <Row g={10}><Bot s={42} /><T s={13.5} c="#343b60" style={{ flex: 1 }}>Route, stays, transfers and tickets go into one plan you can change.</T></Row><Row g={5}><Icon n="shield-checkmark-outline" s={17} c={C.teal} /><T s={12.5} c={C.sub}>Package holidays are ATOL protected through our travel partner.</T></Row></Page>;
}
