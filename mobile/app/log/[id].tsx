import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Btn, C, Card, Icon, Line, Menu, Row, Screen, T, Toggle, back, go, toast, useStore } from "@/ui";
import { dueIn, fmtDay, set, vert } from "@shared/core.ts";
import { openSection } from "../v/[key]";
export default function LogItem() { const { id } = useLocalSearchParams<{ id: string }>(), l = useStore((s) => s.log).find((x) => x.id === id);
  if (!l) return <Screen title="Life Log" />;
  const [v, sec] = l.link.split("/"), S = vert(v)?.sections.find((x) => x.name === sec), quote = S?.mode === "quote";
  return <Screen title={l.name} tab="My Life" footer={S || l.link === "subs" ? <Btn icon="sparkles" t={l.link === "subs" ? "Review subscriptions" : quote ? "Compare and get quotes" : "Find and book"} on={() => (S ? openSection(v, S) : go("/subs"))} /> : undefined}>
    <View style={{ alignItems: "center", gap: 8, paddingVertical: 16 }}><View style={{ width: 92, height: 92, borderRadius: 30, backgroundColor: l.tint + "1c", alignItems: "center", justifyContent: "center" }}><Icon n={l.icon} s={46} c={l.tint} /></View><T s={34} w={800}>{dueIn(l.due)}</T><T s={15} c={C.sub}>{l.kind.replace(/ in$/, "")} on {fmtDay(l.due)}</T></View>
    <Card style={{ gap: 12 }}>{[["For", l.detail], ["Cost", l.cost], ["Source", l.from]].map(([a, b], i) => <View key={a} style={{ gap: 12 }}>{i > 0 && <Line />}<Row style={{ justifyContent: "space-between" }}><T c={C.sub}>{a}</T><T w={700}>{b}</T></Row></View>)}</Card>
    <Card><Menu icon="notifications-outline" t="Remind me" sub="30 days and 7 days before" right={<Toggle label="Remind me" v={l.remind} on={() => set((s) => ({ log: s.log.map((x) => (x.id === id ? { ...x, remind: !x.remind } : x)) }))} />} /></Card>
    <Btn kind="danger" t="Remove from Life Log" on={() => { set((s) => ({ log: s.log.filter((x) => x.id !== id) })); toast("Removed"); back(); }} /></Screen>; }
