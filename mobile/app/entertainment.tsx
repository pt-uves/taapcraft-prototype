import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Btn, C, Card, Empty, Grad, Icon, Img, Row, Screen, Section, T, go, toast } from "@/ui";
import { Banner, Page, SearchBar, Shot, TaapiCard, Tiles, Trust, Two } from "@/parts";
import { acts, kinds } from "@/ent";
import { addPost } from "@shared/core.ts";
export default function Ent() {
  const p = useLocalSearchParams<{ cat?: string; rec?: string }>(), [k, setK] = useState(p.cat ?? "All"), [rec, setRec] = useState(p.rec ?? ""), [done, setDone] = useState(false), s = acts.find((x) => x[0] === rec), ls = acts.filter((a) => k === "All" || a[1] === k);
  if (s) return <Screen title={s[0]} sub={s[1]} dark tab="Home"><View style={{ height: 430, borderRadius: 28, overflow: "hidden" }}><Img n={s[2]} style={{ width: "100%", height: "100%" }} /><Grad h={false} c={["rgba(0,0,0,0)", "rgba(10,8,60,.95)"]} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 210, justifyContent: "flex-end", alignItems: "center", padding: 18, gap: 9 }}><T s={22} w={800} c="#fff" center>{done ? "That was brilliant!" : s[4]}</T><T c={C.aqua} w={700}>{done ? "Score: 92" : "Preview"}</T></Grad></View>{done ? <Row><Btn kind="white" t="Try again" style={{ flex: 1 }} on={() => setDone(false)} /><Btn kind="purple" t="Post to feed" style={{ flex: 1 }} on={() => { addPost({ img: s[2], text: `My take on ${s[0]}. Can you beat 92? 🎤`, tags: [], reel: true }); toast("Posted to Reels"); go("/social?tab=Reels"); }} /></Row> : <Btn kind="purple" icon="radio-button-on" t="Record my take" on={() => setDone(true)} />}<Btn kind="ghost" t="Choose another" on={() => { setRec(""); setDone(false); }} /></Screen>;
  return <Page><Banner img="dancer" icon="musical-notes" t="Pop & Dance" sub="Perform. Battle. Go viral. Create your own pop group." cta="Start a pop group" on={() => go("/pop")} h={166} />
    <SearchBar ph="Search performances, battles, creators..." />
    <Tiles n={3} h={104} items={kinds.map(([t, i, c, img]) => [t, i, c, () => setK(k === t ? "All" : t), img])} />
    <Section t={k === "All" ? "Trending Performances" : k} more={k === "All" ? "See all" : "Show all"} on={() => (k === "All" ? go("/social?tab=Reels") : setK("All"))}>{ls.length ? <Two>{ls.slice(0, k === "All" ? 6 : 12).map((a) => <Shot key={a[0]} img={a[2]} t={a[0]} sub={`${a[3]} takes`} w="48.6%" h={168} play on={() => setRec(a[0])} />)}</Two> : <Empty icon="musical-notes-outline" t="Nothing here yet" sub="Be the first to perform." />}</Section>
    <Trust items={[["heart-outline", "Vote"], ["trophy-outline", "Compete"], ["medal-outline", "Win"], ["trending-up-outline", "Go Viral"]]} />
    <Card on={() => go("/pop/battles")}><Row g={12}><Icon n="flash" s={32} c="#e11d8f" /><View style={{ flex: 1 }}><T s={16} w={800}>Live battles</T><T s={12.5} c={C.sub}>Vote for The Retro Divas or Urban Four</T></View><Icon n="chevron-forward" /></Row></Card>
    <Btn kind="purple" icon="radio-button-on" t="Record Your Performance" on={() => setRec(ls[0][0])} /><TaapiCard t="AskTaapi Entertainment" sub="Find a song, a dance or a group to join." q="find us something fun for Saturday" /></Page>;
}
