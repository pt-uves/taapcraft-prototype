import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Btn, C, Empty, Grid, IconBtn, LRow, Pills, Row, Screen, Section, Sheet, T, Tap, useStore, Icon, go } from "@/ui";
import { rank, vert, visible, price } from "@shared/core.ts";
import { segments } from "@shared/brands.ts";
const sorts = ["Recommended", "Price: low to high", "Price: high to low", "Top rated"];
export default function List() {
  const p = useLocalSearchParams<{ key: string; cat?: string }>(), v = vert(p.key), s = useStore((x) => x);
  const [cat, setCat] = useState(p.cat || "All"), [sort, setSort] = useState(sorts[0]), [cap, setCap] = useState(0), [near, setNear] = useState(false), [open, setOpen] = useState(false);
  if (!v) return <Screen title="Not found" />;
  const seg = v.key === "shopping" ? segments.find((x) => x.name === cat) : undefined;
  const all = visible(s).filter((l) => l.v === v.key), prices = all.map((l) => l.price).sort((a, b) => a - b), caps = [0.35, 0.65, 0.9].map((q) => prices[Math.floor((prices.length - 1) * q)]).filter((x, i, a) => a.indexOf(x) === i);
  let ls = rank(all.filter((l) => (cat === "All" || l.cat === cat) && (!cap || l.price <= cap) && (!near || l.loc)), s);
  if (sort !== sorts[0]) ls = [...ls].sort((a, b) => sort === sorts[3] ? b.rating - a.rating : sort === sorts[1] ? a.price - b.price : b.price - a.price);
  const n = +!!cap + +near + +(sort !== sorts[0]);
  return <Screen title={v.name} sub={`${ls.length} result${ls.length === 1 ? "" : "s"}`} tab="Home" gap={14} right={<IconBtn n="options-outline" label="Filter and sort" badge={n} on={() => setOpen(true)} />}>
    <Pills items={["All", ...v.sections.filter((x) => x.mode === "list").map((x) => x.name)]} val={cat} on={setCat} />
    {seg && <View style={{ gap: 9 }}><T s={13.5} w={700}>Brands in {seg.name}</T><Row wrap g={7}>{seg.brands.map((b) => <Tap key={b} on={() => go(`/brand/${b}`)} label={`Brand ${b}`} style={{ backgroundColor: "#fff", borderWidth: 1, borderColor: C.line, borderRadius: 13, paddingHorizontal: 11, minHeight: 34, justifyContent: "center" }}><T s={12.5} w={700}>{b}</T></Tap>)}</Row>{seg.more && <Btn small kind="ghost" t={`See everything in ${vert(seg.more)!.name}`} on={() => go(`/v/${seg.more}`)} />}</View>}
    {ls.length === 0 ? <Empty icon="search" t="Nothing matches yet" sub="Try another category or clear your filters." cta="Clear filters" on={() => { setCat("All"); setCap(0); setNear(false); }} /> : ["shopping", "fashion", "homegarden", "buysell", "gaming"].includes(v.key) ? <Grid ls={ls} /> : <View style={{ gap: 10 }}>{ls.map((l) => <LRow key={l.id} l={l} />)}</View>}
    <Sheet open={open} close={() => setOpen(false)} title="Filter and sort">
      <Section t="Sort by">{sorts.map((x) => <Pick key={x} t={x} on={sort === x} tap={() => setSort(x)} />)}</Section>
      <Section t="Price">{[0, ...caps].map((x) => <Pick key={x} t={x ? `Up to ${price(x)}` : "Any price"} on={cap === x} tap={() => setCap(x)} />)}</Section>
      <Pick t="Only near me" on={near} tap={() => setNear(!near)} box /><Btn t={`Show ${ls.length} results`} on={() => setOpen(false)} />
    </Sheet>
  </Screen>;
}
const Pick = ({ t, on, tap, box }: { t: string; on: boolean; tap: () => void; box?: boolean }) => <Tap on={tap} label={t}><Row style={{ minHeight: 40 }}><Icon n={box ? (on ? "checkbox" : "square-outline") : on ? "radio-button-on" : "radio-button-off"} c={on ? C.teal : C.sub} /><T s={15} w={on ? 700 : 500}>{t}</T></Row></Tap>;
