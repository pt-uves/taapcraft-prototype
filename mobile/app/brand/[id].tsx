import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Btn, C, Card, G, Grad, Grid, Row, Screen, Section, T, go, toggleFollow, useStore } from "@/ui";
import { rank, visible } from "@shared/core.ts";
import { segments } from "@shared/brands.ts";
export default function Brand() { const { id } = useLocalSearchParams<{ id: string }>(), s = useStore((x) => x), seg = segments.filter((x) => x.brands.includes(id)), on = s.following.includes(`brand-${id}`), all = rank(visible(s).filter((l) => l.source === "marketplacer"), s), own = all.filter((l) => l.seller === id), near = all.filter((l) => l.seller !== id && seg.some((g) => l.cat === g.name || l.v === g.more)).slice(0, 6);
  return <Screen title={id} sub={seg.map((x) => x.name).join(", ")} tab="Home"><Grad c={G.hero} style={{ borderRadius: 26, padding: 20, gap: 12 }}><Row g={14}><View style={{ width: 66, height: 66, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}><T s={28} w={800}>{id[0]}</T></View><View style={{ flex: 1 }}><T s={22} w={800} c="#fff">{id}</T><T c="#dfe6ff">Official store on TaapCraft</T></View></Row><Btn small kind="white" t={on ? "Following" : "Follow brand"} style={{ alignSelf: "flex-start" }} on={() => toggleFollow(`brand-${id}`)} /></Grad>
    {own.length ? <Section t={`From ${id}`}><Grid ls={own} /></Section> : <Card><T w={700}>Full range arrives with the product feed.</T><T c={C.sub}>Here's what's popular in the same department.</T></Card>}
    {near.length > 0 && <Section t="You may also like" on={() => go(`/list/shopping?cat=${seg[0].name}`)}><Grid ls={near} /></Section>}</Screen>; }
