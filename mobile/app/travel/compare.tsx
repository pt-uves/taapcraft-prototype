import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Badge, Bot, C, Card, Grad, G, Icon, Img, LRow, Pills, Row, Screen, T, go, useStore } from "@/ui";
import { lineTotal, planOf } from "@/trip";
import { price, visible } from "@shared/core.ts";
export default function Compare() {
  const { k } = useLocalSearchParams<{ k?: string }>(), p = planOf(k), s = useStore((x) => x), [f, setF] = useState("All"), own = p.lines.reduce((a, l) => a + lineTotal(l), 0), ls = visible(s).filter((l) => l.v === "travel" && l.cat === f);
  const Opt = ({ img, tag, t, sub, pr, unit, cta, to }: { img: string; tag: string; t: string; sub: string; pr: number; unit: string; cta: string; to: string }) => <Card p={0} on={() => go(to)} style={{ overflow: "hidden" }}><Img n={img} style={{ width: "100%", height: 138 }} /><View style={{ position: "absolute", top: 10, right: 10 }}><Badge t={tag} tone="purple" /></View><View style={{ padding: 13, gap: 5 }}><T s={17} w={800}>{t}</T><T s={13} c={C.sub}>{sub}</T><Row style={{ justifyContent: "space-between" }}><Row g={6}><T s={21} w={800}>{price(pr)}</T><T s={13} c={C.sub}>{unit}</T></Row><T w={800} c={C.purple}>{cta}</T></Row><Row g={9}><Icon n="airplane" s={16} /><Icon n="bed" s={16} /><Row g={4}><Icon n="shield-checkmark" s={16} c={C.teal} /><T s={12.5} w={600}>ATOL protected</T></Row></Row></View></Card>;
  return <Screen title="AskTaapi Travel" tab="AskTaapi"><Grad c={G.hero} style={{ alignSelf: "flex-end", maxWidth: "84%", borderRadius: 20, borderBottomRightRadius: 5, padding: 13 }}><T s={15} c="#fff">{p.prompt}</T></Grad><Row g={10} style={{ alignItems: "flex-start" }}><Bot s={42} /><T s={15} style={{ flex: 1, lineHeight: 21 }}>I've found the best options for you from our travel partners. Choose a complete holiday or build your own.</T></Row>
    <Pills items={["All", "Flights", "Hotels", "Packages"]} val={f} on={setF} />
    {f === "All" ? <><Opt img={p.img} tag="Best Value" t={p.pkg.t} sub={p.pkg.sub} pr={p.pkg.price} unit={p.pkg.unit} cta="View deal" to={`/listing/${p.key === "rome" ? "rome7" : "sant5"}`} /><Opt img="hotel3" tag="Build Your Own" t="Custom Trip" sub="Pick your own flights, hotel and experiences" pr={own} unit="for 2 people" cta="Build trip" to={`/travel/build?k=${p.key}`} /></> : ls.map((l) => <LRow key={l.id} l={l} />)}</Screen>;
}
