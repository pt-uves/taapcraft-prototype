import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Badge, Btn, C, Card, Empty, Icon, Img, Pills, Row, Save, T, Tap, go, toast, useStore } from "@/ui";
import { FakeMap, Page, Pin, SearchBar, Title } from "@/parts";
import { home, homePrice } from "@/homes";
import { Facts } from "@/screens/property";
import { visible } from "@shared/core.ts";
const kinds = ["Houses", "Flats", "New Builds", "Commercial", "Land"], sorts = ["Featured", "Price: low to high", "Price: high to low"];
const short = (n: number) => (n >= 1e6 ? `£${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `£${Math.round(n / 1e3)}K` : `£${n.toLocaleString("en-GB")}`);
const spots = [[46, 34], [8, 18], [16, 60], [76, 56], [62, 12], [34, 8], [60, 68]];
export default function Results() {
  const p = useLocalSearchParams<{ mode?: string; q?: string }>(), s = useStore((x) => x), [k, setK] = useState(""), [beds, setBeds] = useState(0), [sort, setSort] = useState(0), [cap, setCap] = useState(0), [big, setBig] = useState(false), [sel, setSel] = useState("");
  const rent = p.mode !== "Buy" && !!p.mode, cat = p.mode === "SpareRoom" ? "Spare rooms" : p.mode === "Rent" ? "Rent" : "Buy", caps = rent ? [0, 1000, 1800, 2500] : [0, 450000, 600000, 1000000];
  let ls = visible(s).filter((l) => l.v === "property" && (p.mode ? l.cat === cat : true) && home(l).beds >= beds && (!cap || l.price <= cap) && (!k || (k === "Houses" ? !/flat|apartment|room/i.test(l.title) : k === "Flats" ? /flat|apartment/i.test(l.title) : false)));
  if (sort) ls = [...ls].sort((a, b) => (sort === 1 ? a.price - b.price : b.price - a.price)); else ls = [...ls].sort((a, b) => +(b.id === "maple") - +(a.id === "maple"));
  const next = (a: number[], v: number, f: (n: number) => void) => f(a[(a.indexOf(v) + 1) % a.length]);
  return <Page gap={14}><Title icon="home" t="Property" sub={p.q ? `${cat} near ${p.q}` : cat} /><SearchBar ph={p.q || "Search by location, postcode or area"} to={(q) => `/property/results?mode=${p.mode ?? "Buy"}&q=${q}`} />
    <Pills items={kinds} val={k} on={(x) => setK(x === k ? "" : x)} />
    <Row g={6} wrap>{([[cap ? `Under ${short(cap)}` : "Price", () => next(caps, cap, setCap)], [beds ? `${beds}+ beds` : "Beds", () => next([0, 2, 3, 4], beds, setBeds)], [sort ? sorts[sort] : "Sort", () => next([0, 1, 2], sort, setSort)]] as [string, () => void][]).map(([t, f]) => <Tap key={t} on={f} label={t} style={{ borderRadius: 18, borderWidth: 1, borderColor: C.line, backgroundColor: "#fff", paddingHorizontal: 13, height: 36, justifyContent: "center" }}><Row g={5}><T s={13} w={700}>{t}</T><Icon n="chevron-down" s={14} /></Row></Tap>)}</Row>
    <FakeMap h={big ? 380 : 200}>{ls.slice(0, 7).map((l, i) => <Pin key={l.id} x={spots[i][0]} y={spots[i][1]} t={short(l.price)} active={sel === l.id} on={() => (sel === l.id ? go(`/listing/${l.id}`) : setSel(l.id))} />)}
      <View pointerEvents="none" style={{ position: "absolute", right: 14, top: 12 }}><T s={12} w={700} c="#3f7a2a">Battersea Park</T></View>
      <Row style={{ position: "absolute", left: 8, right: 8, bottom: 8, justifyContent: "space-between" }}><Btn small kind="white" icon="map-outline" t={big ? "Smaller map" : "View on map"} on={() => setBig(!big)} /><Btn small kind="white" icon="locate-outline" t="Search this area" on={() => toast(`${ls.length} homes in this area`)} /></Row></FakeMap>
    <Row style={{ justifyContent: "space-between" }}><T s={18} w={800}>{ls.length} {ls.length === 1 ? "property" : "properties"} found</T><Tap on={() => toast("Search saved. We'll alert you.")} label="Save search"><Row g={5}><Icon n="notifications" s={17} c={C.teal} /><T s={14} w={700} c={C.teal}>Save search</T></Row></Tap></Row>
    {ls.length ? ls.map((l) => <Card key={l.id} p={9} on={() => go(`/listing/${l.id}`)} style={sel === l.id && { borderColor: C.purple, borderWidth: 2 }}><Row g={12} style={{ alignItems: "flex-start" }}><View><Img n={l.img} style={{ width: 124, height: 112, borderRadius: 15 }} /><View style={{ position: "absolute", top: 7, left: 7 }}><Badge t={l.unit ? "To Rent" : "For Sale"} tone={l.unit ? "purple" : "green"} /></View></View><View style={{ flex: 1, gap: 4 }}><Row style={{ justifyContent: "space-between" }}><T s={17} w={800}>{homePrice(l)}</T><Save id={l.id} /></Row><Row g={4}><Icon n="location-outline" s={14} /><T s={12.5} lines={1} style={{ flex: 1 }}>{l.loc ?? l.sub}</T></Row><Facts l={l} /><T s={12.5} c={C.sub} lines={2}>{l.title}. {l.sub !== l.loc ? l.sub : ""}</T></View></Row></Card>) : <Empty icon="home-outline" t="No homes match" sub="Try another type or fewer bedrooms." cta="Clear filters" on={() => { setK(""); setBeds(0); setCap(0); }} />}</Page>;
}
