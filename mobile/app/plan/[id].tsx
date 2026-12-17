import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Faces } from "@/parts";
import { Avatar, Badge, toggleFollow, Btn, C, Card, Empty, Icon, Img, LRow, Line, Row, Screen, Section, T, go, toast, useStore } from "@/ui";
import { byId, fmtDay, fmtTime, joinPlan } from "@shared/core.ts";
import { people } from "@shared/data.ts";
export default function PlanPage() { const foll = useStore((s) => s.following), { id } = useLocalSearchParams<{ id: string }>(), p = useStore((s) => s.plans).find((x) => x.id === id); if (!p) return <Screen title="Plan"><Empty icon="people-outline" t="Plan not found" sub="It may have finished." /></Screen>;
  const u = people[p.by], on = foll.includes(p.by), l = p.listingId ? byId(p.listingId) : undefined;
  return <Screen title="Join Me" tab="Social" footer={p.joined ? <Row><Btn kind="ghost" t="Split costs" style={{ flex: 1 }} on={() => go("/split")} /><Btn t="Open group chat" style={{ flex: 1 }} disabled={!p.chatId} on={() => go(`/chat/${p.chatId}`)} /></Row> : <Btn kind="blue" t={p.spots ? "Join This Activity" : "This plan is full"} disabled={!p.spots} on={() => { joinPlan(p.id); toast("You're in! Added to your calendar"); }} />}>
    <Img n={p.img} style={{ width: "100%", height: 220, borderRadius: 24 }} /><T s={26} w={800}>{p.title}</T><T s={15} c="#343b60">{p.about}</T>{p.tags && <Row wrap>{p.tags.map((t) => <Badge key={t} t={t} tone="purple" />)}</Row>}
    <Card style={{ gap: 12 }}><Row g={12}><Icon n="calendar" c={C.purple} /><T s={15} w={600}>{fmtDay(p.date)}, {fmtTime(p.date)}</T></Row><Line /><Row g={12}><Icon n="location" c={C.purple} /><T s={15} w={600}>{p.place}</T></Row><Line /><Row g={12}><Icon n="people" c={C.purple} /><T s={15} w={600} style={{ flex: 1 }}>{p.going}/{p.going + p.spots} joined, {p.spots} spot{p.spots === 1 ? "" : "s"} left</T><Faces imgs={["m1", "f2", "f1"]} more={Math.max(0, p.going - 3)} /></Row></Card>
    <Card on={() => go(`/person/${p.by}`)}><Row g={12}><Avatar n={u.img} s={48} ring /><View style={{ flex: 1 }}><T s={12.5} c={C.sub}>Hosted by</T><T s={16} w={800}>{u.name}</T></View>{p.by !== "jack" && <Btn small kind={on ? "ghost" : "cta"} t={on ? "Following" : "Follow"} on={() => toggleFollow(p.by)} />}</Row></Card>{p.points && <Section t="About this Join Me">{p.points.map((x) => <Row key={x}><Icon n="checkmark-circle" s={21} c="#16a34a" /><T s={15}>{x}</T></Row>)}</Section>}
    {l && <Section t="Book your place"><LRow l={l} /></Section>}</Screen>; }
