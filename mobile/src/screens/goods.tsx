import { useState } from "react";
import { View } from "react-native";
import { Badge, C, Card, Grad, Grid, HScroll, Icon, Img, Pills, Row, Section, T, Tap, Tile, go, useStore } from "@/ui";
import { Banner, Page, SearchBar, Tiles } from "@/parts";
import { lives, type Live } from "@/live";
import { AreaPick } from "./local";
import { rank, visible } from "@shared/core.ts";
const map: Record<string, string[]> = { Electronics: ["Tech"], Fashion: ["Trainers", "Fashion", "Bags"], Home: ["Home", "Gifts"], Collectibles: ["Collectibles"] };
export const LiveCard = ({ l, w = 138 }: { l: Live; w?: number | "48.6%" }) => <Tap on={() => go(`/live/${l.id}`)} label={`Live: ${l.t}`} style={{ width: w, height: 186, borderRadius: 18, overflow: "hidden" }}><Img n={l.img} style={{ position: "absolute", width: "100%", height: "100%" }} /><Grad h={false} c={["rgba(8,12,50,.25)", "rgba(8,12,50,.92)"]} style={{ flex: 1, padding: 9, justifyContent: "space-between" }}><Row style={{ justifyContent: "space-between" }}><View style={{ backgroundColor: "#c9143c", borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 }}><T s={11} w={800} c="#fff">LIVE</T></View><Row g={3}><Icon n="eye" s={13} c="#fff" /><T s={12} w={700} c="#fff">{l.watching}</T></Row></Row><View style={{ gap: 4 }}><T s={14} w={800} c="#fff" lines={2}>{l.t}</T><Row g={4}><Icon n="location" s={13} c="#fff" /><T s={12} c="#fff">{l.place}</T></Row></View></Grad></Tap>;
export default function Goods() {
  const s = useStore((x) => x), [f, setF] = useState("All"), [area, setArea] = useState("Manchester (10 miles)"), all = rank(visible(s).filter((l) => l.v === "buysell"), s), ls = all.filter((l) => f === "All" || map[f].includes(l.cat));
  return <Page><Banner img="sneaker7" icon="pricetag" t="Local Goods" sub="Buy, sell and discover new, used and unique goods from local sellers." cta="Shop Live & Buy" on={() => go("/live")} h={172} /><SearchBar ph="Search for items, sellers or categories" filter={() => go("/list/buysell")} />
    <Tiles n={6} h={78} items={[["Live Shopping", "radio", "#e11d48", "/live"], ["Buy Now", "pricetag", "#2563eb", "/list/buysell"], ["My Shop", "cart", "#f59e0b", "/myshop"], ["Sell an Item", "cube", "#7c3aed", "/sell"], ["Deals", "gift", "#16a34a", "/live?tab=Deals"], ["Auctions", "hammer", "#ea580c", "/live?tab=Auctions"]]} />
    <Pills items={["All", ...Object.keys(map)]} val={f} on={setF} /><AreaPick val={area} on={setArea} />
    <Section t={`Live Now (${lives.length})`} on={() => go("/live")}><HScroll gap={9}>{lives.map((l) => <LiveCard key={l.id} l={l} />)}</HScroll></Section>
    <Section t="Trending in Local Goods" on={() => go("/list/buysell")}>{f === "All" ? <HScroll>{["g-phones", "g-ps5", "g-castle", "g-watch"].map((i) => s.listings.find((l) => l.id === i)!).map((l) => <Tile key={l.id} l={l} w={154} />)}</HScroll> : null}<Grid ls={ls.slice(0, 8)} /></Section>
    <Card on={() => go("/sell")}><Row g={12}><Icon n="storefront-outline" s={26} c={C.purple} /><View style={{ flex: 1 }}><T w={800} s={15}>Got something to sell?</T><T s={13} c={C.sub}>List it in minutes from MyShop.</T></View><Badge t="List it" tone="purple" /></Row></Card></Page>;
}
