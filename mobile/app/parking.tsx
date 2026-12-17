import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Btn, C, Card, Field, Icon, Pills, Row, Screen, Section, T, Tap, go } from "@/ui";
import { FakeMap, FeatCard, Pin, Two } from "@/parts";
import { addToBasket, byId, gbp, visible } from "@shared/core.ts";
export default function Parking() {
  const { scan } = useLocalSearchParams<{ scan?: string }>(), [code, setCode] = useState(""), [found, setFound] = useState(false), [hrs, setHrs] = useState("2 hours"), [reg, setReg] = useState("AB23 CDE"), l = byId("park-central")!, n = hrs === "All day" ? 8 : +hrs[0], ls = visible().filter((x) => x.v === "parking");
  if (scan) return <Screen title="Scan & Pay" sub="Point at the code on the parking sign" tab="Home" footer={found ? <Btn t={`Pay ${gbp(l.price * n)}`} on={() => { addToBasket(l.id, { option: `${hrs}, ${reg}`, priceOverride: l.price * n }); go("/basket"); }} /> : undefined}>
    {!found ? <><Tap on={() => setFound(true)} label="Scan the code" style={{ height: 300, borderRadius: 26, backgroundColor: C.navy, alignItems: "center", justifyContent: "center", gap: 16 }}><View style={{ width: 170, height: 170, borderRadius: 24, borderWidth: 4, borderColor: C.aqua, alignItems: "center", justifyContent: "center" }}><Icon n="qr-code-outline" s={110} c="#fff" /></View><T c="#fff" w={700}>Tap to scan</T></Tap><Field label="Or type the location code" placeholder="4821" keyboardType="number-pad" value={code} onChangeText={setCode} /><Btn t="Find this car park" disabled={code.length < 3} on={() => setFound(true)} /></>
      : <><Card style={{ gap: 5 }}><T s={18} w={800}>{l.title}</T><T c={C.sub}>Location 4821, {gbp(l.price)} an hour</T></Card><Field label="Registration" autoCapitalize="characters" value={reg} onChangeText={setReg} /><Section t="How long?"><Pills items={["1 hour", "2 hours", "4 hours", "All day"]} val={hrs} on={setHrs} /></Section></>}</Screen>;
  return <Screen title="Find parking" sub="Spaces near South Bank" tab="Home"><FakeMap h={250}>{ls.slice(0, 5).map((x, i) => <Pin key={x.id} x={[12, 46, 70, 24, 58][i]} y={[22, 48, 22, 66, 74][i]} t={gbp(x.price, x.price % 1 ? 2 : 0)} on={() => go(`/listing/${x.id}`)} />)}</FakeMap><Row g={8}><Btn small kind="ghost" icon="qr-code-outline" t="Scan & Pay" on={() => go("/parking?scan=1")} /><Btn small kind="ghost" icon="flash-outline" t="EV spaces" on={() => go("/list/parking?cat=EV")} /></Row><Two>{ls.map((x) => <FeatCard key={x.id} id={x.id} />)}</Two></Screen>;
}
