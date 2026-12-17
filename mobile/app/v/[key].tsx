import { useLocalSearchParams } from "expo-router";
import type { ReactElement } from "react";
import { View } from "react-native";
import { Badge, Btn, C, Card, Field, G, Grad, Grid, HScroll, Icon, IconBtn, Img, LRow, Row, Screen, Section, T, Tap, Tile, back, go, toast, useStore, useTop } from "@/ui";
import { rank, vert, visible } from "@shared/core.ts";
import type { Section as Sec } from "@shared/data.ts";
import { Landing, Motors, Shopping, landings } from "@/landings";
import Property from "@/screens/property";
import Taxi from "@/screens/taxi";
import Fashion from "@/screens/fashion";
import Local from "@/screens/local";
import Goods from "@/screens/goods";
import Gaming from "@/screens/gaming";
import Travel from "@/screens/travel";

export const openSection = (v: string, s: Sec) => go(s.mode === "quote" ? `/quote/${v}/${s.name}` : `/list/${v}?cat=${s.name}`);
const custom: Record<string, () => ReactElement> = { motors: Motors, shopping: Shopping, property: Property, taxis: Taxi, fashion: Fashion, local: Local, buysell: Goods, gaming: Gaming, travel: Travel };
export default function Vertical() {
  const { key } = useLocalSearchParams<{ key: string }>(), Own = custom[key];
  return Own ? <Own /> : landings[key] ? <Landing k={key} /> : <Plain />;
}
/** Categories without their own landing page (Legal) use this general layout. */
function Plain() {
  const { key } = useLocalSearchParams<{ key: string }>(), v = vert(key), s = useStore((x) => x), top = useTop();
  if (!v) return <Screen title="Not found" />;
  const ls = rank(visible(s).filter((l) => l.v === key || (key === "experiences" && l.v === "travel" && l.cat === "Attraction tickets")), s), grid = ["shopping", "beauty", "buysell", "gaming"].includes(key);
  return <Screen tab="Home" photo head={<View style={{ height: 248, overflow: "hidden", borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
      <Img n={v.hero} style={{ position: "absolute", width: "100%", height: "100%" }} /><Grad h={false} c={["rgba(8,16,60,.55)", "rgba(8,16,60,.12)", "rgba(8,16,60,.88)"]} style={{ flex: 1, paddingTop: top, justifyContent: "space-between" }}>
        <Row style={{ paddingHorizontal: 8, justifyContent: "space-between" }}><IconBtn n="chevron-back" s={26} label="Back" c="#fff" on={back} /><T s={17} w={800} c="#fff">{v.name}</T><IconBtn n="search" label="Search" c="#fff" on={() => go("/search")} /></Row>
        <View style={{ padding: 16, gap: 2 }}><T s={27} w={800} c="#fff">{v.title}</T><T s={14.5} w={600} c="#e6ebff">{v.sub}</T></View></Grad></View>}>
    {v.sections.length > 0 && <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: "2.6%", rowGap: 10 }}>{v.sections.map((x) => <Tap key={x.name} on={() => openSection(key, x)} label={x.name} style={{ width: "23%", minHeight: 88, alignItems: "center", gap: 6, paddingVertical: 9, paddingHorizontal: 3, backgroundColor: "#fff", borderRadius: 18, borderWidth: 1, borderColor: C.line }}><Grad c={[v.tint + "26", "#f1e8ff"]} style={{ width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" }}><Icon n={x.icon} s={22} c={v.tint} /></Grad><T s={11.5} w={700} center lines={2} style={{ lineHeight: 13.5 }}>{x.name}</T></Tap>)}</View>}
    <Tap on={() => go(`/chat-ai?q=${({ travel: "Plan a London weekend for two under £500", motors: "Find me a family SUV under £30,000", property: "Find me a flat to rent", local: "I need a plumber tomorrow", shopping: "Find trainers under £100", jobs: "Find me a job", utilities: "Compare broadband" } as Record<string, string>)[key] ?? "Find me a deal"}`)} label="Ask Taapi to find it"><Grad c={G.hero} style={{ borderRadius: 20, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 }}><Icon n="sparkles" s={24} c={C.aqua} /><View style={{ flex: 1 }}><T s={15.5} w={800} c="#fff">Rather just say it?</T><T s={13} c="#dbe4ff">Tell Taapi what you need and compare in seconds.</T></View><Icon n="arrow-forward" c="#fff" /></Grad></Tap>
    {ls.some((l) => l.was) && <Section t="Price drops"><HScroll>{ls.filter((l) => l.was).map((l) => <Tile key={l.id} l={l} w={178} />)}</HScroll></Section>}
    {ls.length > 0 && <Section t={key === "local" || key === "legal" ? "Top rated near you" : "Popular now"} on={() => go(`/list/${key}`)}>{grid ? <Grid ls={ls.slice(0, 8)} /> : <View style={{ gap: 10 }}>{ls.slice(0, 6).map((l) => <LRow key={l.id} l={l} />)}</View>}</Section>}
    {v.supply === "native" && <Card><Row g={12}><Icon n="storefront-outline" s={26} c={C.purple} /><View style={{ flex: 1 }}><T w={800} s={15}>{key === "buysell" ? "Got something to sell?" : "Offer this service?"}</T><T s={13} c={C.sub}>List it in minutes from MyShop.</T></View><Btn small kind="ghost" t="List it" on={() => go("/myshop")} /></Row></Card>}
  </Screen>;
}
