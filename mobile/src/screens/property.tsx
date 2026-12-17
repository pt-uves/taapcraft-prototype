import { useState } from "react";
import { View } from "react-native";
import { Badge, Btn, C, Card, Icon, Img, Row, Save, Section, T, Tap, go, useStore } from "@/ui";
import { Banner, Page, Seg, SearchBar, Tiles, Two, type TileDef } from "@/parts";
import { home, homePrice } from "@/homes";
import { byId } from "@shared/core.ts";
import type { Listing } from "@shared/data.ts";
export const Facts = ({ l, sq }: { l: Listing; sq?: boolean }) => { const h = home(l); return <Row g={11}>{([["bed-outline", h.beds], ["water-outline", h.baths], ["car-outline", h.parking]] as const).map(([i, n]) => <Row key={i} g={3}><Icon n={i} s={15} /><T s={12.5} w={600}>{n}</T></Row>)}{sq && <T s={12} w={600} lines={1}>{h.sqft.toLocaleString("en-GB")} sq ft</T>}</Row>; };
export const propertyServices: TileDef[] = [["Legal Conveyor", "document-text", "#2563eb", "/quote/property/Conveyancing"], ["Find a Builder", "construct", "#f59e0b", "/list/local?cat=Builders"], ["Broadband", "wifi", "#2563eb", "/quote/utilities/Broadband"], ["Energy", "flash", "#22c55e", "/quote/utilities/Energy"], ["Insurance", "shield-checkmark", "#2563eb", "/quote/property/Home insurance"], ["Removals", "bus", "#7c3aed", "/quote/property/Removals"], ["Surveys", "clipboard", "#e11d48", "/quote/property/Surveys"], ["Interior & Furniture", "bed", "#f59e0b", "/v/homegarden"]];
export default function Property() {
  const [m, setM] = useState("Buy"), s = useStore((x) => x), to = (q: string) => `/property/results?mode=${m}&q=${q}`;
  return <Page><Banner img="house5" icon="home" t="Property" sub="Find your next home, rent, or investment." h={126} /><Seg items={[["Buy", "home-outline"], ["Rent", "pricetag-outline"], ["SpareRoom", "people-outline"]]} val={m} on={setM} />
    <SearchBar ph="Search by location, postcode or area" to={to} filter={() => go(to("London, SW11"))} /><Btn kind="blue" t="Search properties" icon="arrow-forward" on={() => go(to("London, SW11"))} />
    <Section t="Property Services" more="See all" on={() => go("/property/services")}><Tiles items={propertyServices} /></Section>
    <Section t="Featured Properties" more="See all" on={() => go(to(""))}><Two>{["detached", "town"].map((i) => byId(i)!).filter((l) => s.listings.includes(l)).map((l) => <Card key={l.id} p={0} on={() => go(`/listing/${l.id}`)} style={{ width: "48.6%", overflow: "hidden" }}><Img n={l.img} style={{ width: "100%", height: 104 }} /><View style={{ position: "absolute", top: 8, left: 8 }}><Badge t={l.unit ? "To Rent" : "For Sale"} tone={l.unit ? "purple" : "blue"} /></View><View style={{ position: "absolute", top: 5, right: 5 }}><Save id={l.id} /></View><View style={{ padding: 10, gap: 3 }}><T s={17} w={800}>{homePrice(l)}</T><T s={12.5} lines={1}>{l.title}</T><Row g={4}><Icon n="location" s={13} c="#0d9488" /><T s={12.5}>{l.loc}</T></Row><Facts l={l} sq /></View></Card>)}</Two></Section>
    <Tap on={() => go("/quote/property/Valuation")} label="Value my home"><Card><Row g={12}><Icon n="trending-up" s={26} c={C.teal} /><View style={{ flex: 1 }}><T w={800} s={15}>What's my home worth?</T><T s={13} c={C.sub}>Free valuation from local agents</T></View><Icon n="chevron-forward" /></Row></Card></Tap></Page>;
}
