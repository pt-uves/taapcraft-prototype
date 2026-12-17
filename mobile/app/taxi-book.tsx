import { Redirect, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Btn, C, Card, Held, Icon, Img, Line, Row, Screen, T, go, toast } from "@/ui";
import { set, addToBasket, byId, gbp } from "@shared/core.ts";
import { seedTaxi } from "@/taxi";
export default function Book() {
  const p = useLocalSearchParams<{ name: string; price: string; to: string; mins: string }>();
  if (!+p.price) return <Redirect href={"/v/taxis" as never} />;
  return <Screen title="Confirm your ride" tab="Home" footer={<Btn t={`Add to basket, ${gbp(+p.price)}`} on={() => { if (!byId("taxi")) set((s) => ({ listings: [...s.listings, seedTaxi] })); addToBasket("taxi", { option: `${p.name} to ${p.to}`, priceOverride: +p.price, date: new Date(Date.now() + +p.mins * 6e4).toISOString() }); toast("Ride added"); go("/basket"); }} />}>
    <Img n="taxi" style={{ width: "100%", height: 190, borderRadius: 22 }} />
    <Card style={{ gap: 12 }}><Row g={12}><Icon n="car" s={26} c={C.teal} /><View style={{ flex: 1 }}><T s={17} w={800}>{p.name}</T><T c={C.sub}>{p.mins} minutes away</T></View><T s={18} w={800}>{gbp(+p.price)}</T></Row><Line /><Row><Icon n="location" c={C.purple} /><T w={600}>To {p.to}</T></Row></Card>
    <Held t="You confirm and pay once, in your TaapCraft basket. Free cancellation until the driver sets off." />
  </Screen>;
}
