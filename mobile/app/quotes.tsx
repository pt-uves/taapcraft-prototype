import { View } from "react-native";
import { Badge, Btn, C, Card, Empty, Row, Screen, T, go, toast, useStore } from "@/ui";
import { ago, answerQuote, gbp } from "@shared/core.ts";
export default function Quotes() {
  const qs = useStore((s) => s.quotes).filter((q) => q.customer === "Jack Anderson"), vs = useStore((s) => s.vendors);
  return <Screen title="My quotes" tab="My Life" gap={12}>{qs.length ? qs.map((q) => <Card key={q.id} style={{ gap: 8 }}><Row style={{ justifyContent: "space-between" }}><T s={16} w={800}>{q.title}</T><Badge t={q.status === "New" ? "Waiting for reply" : q.status === "Sent" ? "Quote ready" : q.status} tone={q.status === "New" ? "amber" : q.status === "Declined" ? "grey" : "green"} /></Row><T s={13} c={C.sub}>{vs.find((v) => v.id === q.sellerId)?.name}, {ago(q.at)}</T><T>{q.details}</T>{q.status === "Sent" && <View style={{ gap: 10 }}><T s={24} w={800}>{gbp(q.price!)}</T>{q.note && <T c={C.sub}>{q.note}</T>}<Row><Btn small kind="ghost" t="Decline" style={{ flex: 1 }} on={() => answerQuote(q.id, false)} /><Btn small t="Accept" style={{ flex: 1 }} on={() => { answerQuote(q.id, true); toast("Added to basket"); go("/basket"); }} /></Row></View>}</Card>) : <Empty icon="document-text-outline" t="No quotes yet" sub="Ask a local business for a price and it will show up here." cta="Find a business" on={() => go("/v/local")} />}</Screen>;
}
