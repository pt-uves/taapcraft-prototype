import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Btn, G, Grad, Grid, Img, Screen, Section, T, go, toast } from "@/ui";
import { TaapiCard } from "@/parts";
import { edits } from "@/looks";
import { addToBasket, byId, gbp } from "@shared/core.ts";
export default function Edit() { const { k } = useLocalSearchParams<{ k: string }>(), e = edits[k]; if (!e) return <Screen title="Not found" />; const ls = e.items.map((i) => byId(i)).filter((l) => !!l), t = ls.reduce((a, l) => a + l.price, 0);
  return <Screen title={k} tab="Home" footer={<Btn t={`Add the whole look, ${gbp(t)}`} on={() => { ls.forEach((l) => addToBasket(l.id)); toast("Look added to basket"); go("/basket"); }} />}><View style={{ height: 190, borderRadius: 26, overflow: "hidden" }}><Img n={e.img} style={{ position: "absolute", width: "100%", height: "100%" }} /><Grad h={false} c={["rgba(8,12,50,0)", "rgba(8,12,50,.85)"]} style={{ flex: 1, justifyContent: "flex-end", padding: 16 }}><T s={25} w={800} c="#fff">{k}</T><T s={15} c="#fff">{e.sub}</T></Grad></View><Section t="Complete the look"><Grid ls={ls} /></Section><TaapiCard t="Not quite right?" sub="Tell the stylist your size, budget and dress code." q="/fashion/stylist" btn="Try Now" /></Screen>; }
