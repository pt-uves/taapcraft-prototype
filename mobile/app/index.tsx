import { Redirect } from "expo-router";
import { View } from "react-native";
import { AskBar, C, G, Grad, Icon, Img, Row, Screen, Section, Skyline, T, Tap, go, useStore } from "@/ui";
import { verticals } from "@shared/data.ts";

const hour = new Date().getHours();
export const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
export const openVertical = (k: string) => go(k === "food" ? "/food" : `/v/${k}`);

const homeOrder = ["food", "travel", "experiences", "jobs", "taxis", "motors", "property", "local", "buysell", "shopping", "beauty", "fashion", "gaming", "utilities", "business"];
export default function Home() {
  const s = useStore((x) => x);
  if (!s.signedIn) return <Redirect href={"/welcome" as never} />;
  if (s.business) return <Redirect href={"/biz" as never} />;
  return <Screen tab="Home" gap={20} head={<><Skyline title={`${greeting} Jack`} sub="What can Taapi do for you today?" h={222} /><View style={{ marginTop: -34, paddingHorizontal: 14 }}><AskBar /></View></>}>
    <Section t="Explore TaapCraft" on={() => go("/categories")}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: "2%", rowGap: 9 }}>
        {homeOrder.map((k) => <VTile key={k} k={k} />)}
      </View>
    </Section>
    <Section t="Discover on TaapCraft" on={() => go("/search")}>
      <Row g={9}><Promo w={1} img="yoga" t={"Manifestation\n& Mind"} on={() => go("/mind")} /><Promo w={1} img="singing" t={"Social\nEntertainment"} on={() => go("/entertainment")} /><Promo w={1} img="concert" t={"Events &\nTickets"} on={() => go("/v/experiences")} /></Row>
      <Row g={9}><Promo w={1} icon="shield-checkmark-outline" t={"Insurance\nComparison"} on={() => go("/quote/motors/Car insurance")} /><Promo w={1} img="ferrari" t={"GTL: Gangs\nTake London"} on={() => go("/gtl")} /><Promo w={1} icon="wifi" t={"Broadband\nOffers"} on={() => go("/quote/utilities/Broadband")} /></Row>
      <Row g={9}>
        <Tap on={() => go("/stylist")} label="AI Stylists" style={{ flex: 1.75, borderRadius: 18, overflow: "hidden" }}><Grad c={["#20e3e8", "#b04bff"]} style={{ padding: 2, borderRadius: 18 }}><Grad c={["#10104a", "#3a1178"]} style={{ height: 98, borderRadius: 16, overflow: "hidden", flexDirection: "row" }}><View style={{ flex: 1, padding: 11, justifyContent: "space-between" }}><Icon n="sparkles" s={21} c="#d9b4ff" /><View><T s={16.5} w={800} c="#fff">AI Stylists</T><T s={11} w={600} c="#e3dcff" lines={1}>Fashion, home, beauty</T></View></View><Img n="stylist" style={{ width: 44, height: "100%" }} /><Img n="lamp" style={{ width: 34, height: "100%" }} /></Grad></Grad></Tap>
        <Promo w={1} img="gamer2" t={"Live\nShopping"} on={() => go("/live")} /></Row>
    </Section>
  </Screen>;
}
export function VTile({ k, w = "18.4%" }: { k: string; w?: `${number}%` }) {
  const v = verticals.find((x) => x.key === k)!;
  return <Tap on={() => openVertical(k)} label={v.name} style={{ width: w, height: 98, borderRadius: 14, overflow: "hidden", backgroundColor: "#eef3ff", borderWidth: 1, borderColor: "#dfe5f8", boxShadow: "0 3px 9px rgba(40,50,120,.10)" }}>
    <Img n={v.img} style={{ width: "100%", height: 54 }} />
    <View style={{ position: "absolute", top: 36, left: 5, width: 25, height: 25, borderRadius: 13, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,.18)" }}><Icon n={v.icon} s={15} c={v.tint} /></View>
    <View style={{ flex: 1, alignItems: "center", justifyContent: "flex-end", paddingBottom: 4, paddingHorizontal: 0, paddingTop: 8 }}><T s={v.name.length > 10 && !v.name.includes(" ") ? 9.8 : 10.8} w={700} center lines={2} style={{ lineHeight: 12 }}>{v.name}</T></View>
  </Tap>;
}
const Promo = ({ w, img, icon, t, on }: { w: number; img?: string; icon?: string; t: string; on: () => void }) => <Tap on={on} label={t.replace("\n", " ")} style={{ flex: w, height: 102, borderRadius: 18, overflow: "hidden", backgroundColor: C.navy }}>
  {img ? <Img n={img} style={{ position: "absolute", width: "100%", height: "100%" }} /> : <Grad c={G.night} style={{ position: "absolute", width: "100%", height: "100%" }} />}
  {img && <Grad h={false} c={["rgba(8,12,50,.05)", "rgba(8,12,50,.9)"]} style={{ position: "absolute", width: "100%", height: "100%" }} />}
  <View style={{ flex: 1, padding: 9, justifyContent: icon ? "space-between" : "flex-end" }}>{icon && <Icon n={icon} s={30} c="#a8e8ff" />}<T s={13} w={800} c="#fff" style={{ lineHeight: 15.5 }}>{t}</T></View></Tap>;
