import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ScrollView, TextInput, View, type ScrollViewInstance } from "react-native";
import { Bot, Btn, C, Card, G, Grad, Icon, FakeStatus, IconBtn, Img, LRow, Line, Row, T, Tap, back, go, toast, useTop, Badge } from "@/ui";
import { addPlanToBasket, planTotal, reply, starters, type Action, type Reply } from "@shared/ask.ts";
import { byId, fmtDay, gbp, getState, set, uid } from "@shared/core.ts";
const quip: Record<string, string> = { "Productive & Friendly": "", "Funny & Sarcastic": " You're welcome, by the way.", "Savage 18+": " Now stop scrolling and pick one." };
type M = { id: string; me?: boolean; text: string; r?: Reply };
export default function ChatAI() {
  const p = useLocalSearchParams<{ q?: string; voice?: string }>(), top = useTop(), ref = useRef<ScrollViewInstance>(null);
  const [ms, setMs] = useState<M[]>([]), [t, setT] = useState(""), [steps, setSteps] = useState<string[] | null>(null), [n, setN] = useState(0), [busy, setBusy] = useState(false), [voice, setVoice] = useState(false), started = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]), later = (f: () => void, ms: number) => { timers.current.push(setTimeout(f, ms)); };
  const send = (q: string) => {
    if (!q.trim() || busy) return;
    setMs((m) => { if (!m.length) set((s) => ({ askHistory: [{ id: uid("h"), title: q, at: new Date().toISOString() }, ...s.askHistory.filter((h) => h.title !== q)].slice(0, 20) })); return [...m, { id: uid("a"), me: true, text: q }]; });
    setT(""); setBusy(true); const r = reply(q), wait = r.steps ? r.steps.length * 650 + 400 : 800;
    if (r.steps) { setSteps(r.steps); setN(0); r.steps.forEach((_, i) => later(() => setN(i + 1), (i + 1) * 650)); }
    later(() => { setSteps(null); setBusy(false); setMs((m) => [...m, { id: uid("a"), text: r.text + (quip[getState().persona] ?? ""), r }]); }, wait);
  };
  const speak = () => { setVoice(true); later(() => { setVoice(false); send("Where is my order?"); }, 2200); };
  useEffect(() => { if (started.current) return; started.current = true; if (p.q) send(p.q); else if (p.voice) speak(); });
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { const x = setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 80); return () => clearTimeout(x); }, [ms, n, steps]);
  const act = (a: Action) => (a.say ? send(a.say) : a.href && go(a.href));
  return <View style={{ flex: 1, backgroundColor: C.bg }}><FakeStatus /><Grad c={["#e6f9ff", "#f4eaff"]} style={{ paddingTop: top, paddingBottom: 8 }}><Row g={6} style={{ paddingHorizontal: 8 }}><IconBtn n="chevron-back" s={26} label="Back" on={back} /><Bot s={42} /><View style={{ flex: 1 }}><T s={17} w={800}>AskTaapi</T><T s={12} c={C.sub}>You always confirm</T></View><IconBtn n="happy-outline" label="Taapi's personality" on={() => go("/personality")} /><IconBtn n="time-outline" label="Previous chats" on={() => go("/history")} /><IconBtn n="create-outline" label="New chat" on={() => { setMs([]); setT(""); }} /></Row></Grad>
    <ScrollView ref={ref} style={{ flex: 1 }} contentContainerStyle={{ padding: 14, gap: 14 }} keyboardShouldPersistTaps="handled">
      {!ms.length && !busy && <View style={{ alignItems: "center", gap: 12, paddingTop: 18 }}><Bot s={120} full /><T s={24} w={800} center>What can I sort for you?</T>{starters.map((s) => <Tap key={s} label={s} on={() => send(s)} style={{ width: "100%" }}><Card><Row><Icon n="sparkles" s={17} c={C.purple} /><T w={600} s={15} style={{ flex: 1 }}>{s}</T><Icon n="arrow-forward" s={16} /></Row></Card></Tap>)}</View>}
      {ms.map((m) => m.me ? <Grad key={m.id} c={G.hero} style={{ alignSelf: "flex-end", maxWidth: "84%", borderRadius: 22, borderBottomRightRadius: 6, padding: 13 }}><T s={15} c="#fff">{m.text}</T></Grad> : <View key={m.id} style={{ gap: 10 }}><Row g={8} style={{ alignItems: "flex-start" }}><Bot s={34} /><View style={{ flex: 1 }}><Card style={{ borderTopLeftRadius: 6 }}><T s={15} style={{ lineHeight: 21 }}>{m.text}</T></Card></View></Row>
        {m.r?.intents && <Card style={{ gap: 11 }}><T w={800}>I've spotted {m.r.intents.length} things to sort</T>{m.r.intents.map((i) => <Row key={i.name} g={11}><View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: C.violet, alignItems: "center", justifyContent: "center" }}><Icon n={i.icon} s={19} c={C.purple} /></View><View><T w={700}>{i.name}</T><T s={12.5} c={C.sub}>{i.sub}</T></View></Row>)}</Card>}
        {m.r?.cards?.map((id) => byId(id)).filter((l) => !!l).map((l) => <LRow key={l.id} l={l} />)}
        {m.r?.plan && <PlanCard p={m.r.plan} />}
        {m.r?.actions && <Row wrap>{m.r.actions.map((a) => <Btn key={a.label} small kind={a.primary ? "cta" : "ghost"} t={a.label} on={() => act(a)} />)}</Row>}</View>)}
      {busy && <Row g={8} style={{ alignItems: "flex-start" }}><Bot s={34} /><Card style={{ gap: 9, minWidth: 180 }}>{steps ? steps.map((s, i) => <Row key={s}><Icon n={i < n ? "checkmark-circle" : "ellipse-outline"} s={19} c={i < n ? C.teal : "#b5bcd3"} /><T w={i < n ? 700 : 500} c={i < n ? C.ink : C.sub}>{s}</T></Row>) : <T c={C.sub}>Thinking...</T>}</Card></Row>}
    </ScrollView>
    <View style={{ backgroundColor: "#fff", borderTopWidth: 1, borderColor: C.line, padding: 12, paddingBottom: 30 }}>{voice ? <Grad c={G.hero} style={{ borderRadius: 26, height: 52, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 }}><Icon n="mic" c={C.aqua} /><T w={800} c="#fff">Listening...</T></Grad> : <Row style={{ backgroundColor: C.lilac, borderRadius: 26, paddingLeft: 16, paddingRight: 6, height: 52 }}><TextInput accessibilityLabel="Message Taapi" value={t} onChangeText={setT} onSubmitEditing={() => send(t)} placeholder="Ask Taapi anything..." placeholderTextColor={C.sub} style={{ flex: 1, minWidth: 0, height: 50, fontFamily: "Figtree_500Medium", fontSize: 15, color: C.ink, outlineStyle: "none" } as never} /><IconBtn n="mic-outline" label="Speak" on={speak} /><Tap label="Send" on={() => send(t)} disabled={busy || !t.trim()}><Grad c={G.cta} style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", opacity: t.trim() ? 1 : 0.5 }}><Icon n="send" s={17} c="#fff" /></Grad></Tap></Row>}</View>
  </View>;
}
function PlanCard({ p }: { p: NonNullable<Reply["plan"]> }) {
  const [gone, setGone] = useState<string[]>([]), live = { ...p, lines: p.lines.filter((l) => !gone.includes(l.id)) }, t = planTotal(live);
  return <Card style={{ gap: 12 }}><Row style={{ justifyContent: "space-between" }}><T s={18} w={800}>{p.title}</T><Badge t="2 people" tone="purple" icon="people" /></Row>
    {live.lines.map((x) => { const l = byId(x.id)!; return <Row key={x.id} g={11}><Tap on={() => go(`/listing/${l.id}`)} label={l.title}><Img n={l.img} style={{ width: 58, height: 58, borderRadius: 14 }} /></Tap><View style={{ flex: 1 }}><T w={800} lines={1}>{l.title}</T><T s={12} c={C.sub} lines={2}>{[x.date && fmtDay(x.date), x.option, x.qty > 1 && `x${x.qty}`].filter(Boolean).join(" • ")}</T></View><View style={{ alignItems: "flex-end" }}><T w={800}>{gbp(l.price * x.qty, 0)}</T><Tap on={() => setGone([...gone, x.id])} label={`Remove ${l.title}`} style={{ paddingVertical: 4 }}><T s={12.5} w={700} c={C.link}>Remove</T></Tap></View></Row>; })}
    <Line /><Row style={{ backgroundColor: "#e2fbf7", borderRadius: 16, padding: 12, justifyContent: "space-between" }}><View><T s={19} w={800}>Total {gbp(t, 0)}</T><T s={13} w={600} c="#0a4a52">{gbp(p.budget - t, 0)} under your {gbp(p.budget, 0)} budget</T></View><Icon n="checkmark-circle" s={28} c={C.teal} /></Row>
    <Btn t="Add everything to basket" disabled={!live.lines.length} on={() => { addPlanToBasket(live); toast("Plan added to basket"); router.push("/basket" as never); }} /></Card>;
}
