import { router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Bot, Btn, C, Card, G, Grad, Held, Icon, Img, Row, Screen, T, go, useStore } from "@/ui";
import { gbp } from "@shared/core.ts";
export default function Success() {
  const { id } = useLocalSearchParams<{ id: string }>(), o = useStore((s) => s.orders).find((x) => x.id === id);
  if (!o) return <Screen photo title="Order" />;
  return <Screen photo plain noBar head={<Grad c={G.hero} style={{ paddingTop: 76, paddingBottom: 30, alignItems: "center", gap: 10, borderBottomLeftRadius: 34, borderBottomRightRadius: 34 }}><Bot s={120} full /><T s={30} w={800} c="#fff">All sorted!</T><T s={15} c="#dfe6ff">{o.id} • {gbp(o.total)} paid with {o.payment}</T></Grad>} footer={<View style={{ gap: 10 }}><Btn t="Track in My Life" on={() => router.replace(`/order/${o.id}` as never)} /><Btn t="Back to home" kind="ghost" on={() => router.dismissTo("/" as never)} /></View>}>
    <Card style={{ gap: 12 }}>{o.items.map((i) => <Row key={i.id} g={12}><Img n={i.img} style={{ width: 48, height: 48, borderRadius: 12 }} /><View style={{ flex: 1 }}><T w={700} s={15}>{i.title}</T><T s={12.5} c={C.sub}>{i.status === "Placed" ? `Sent to ${i.seller}` : `Confirmed by ${i.seller}`}</T></View><Icon n={i.status === "Placed" ? "time" : "checkmark-circle"} s={24} c={i.status === "Placed" ? "#c26a00" : C.green} /></Row>)}</Card>
    <Held /><Btn t="Share your plan" kind="ghost" icon="share-social-outline" on={() => go(`/create?tag=${o.items[0].listingId}`)} />
  </Screen>;
}
