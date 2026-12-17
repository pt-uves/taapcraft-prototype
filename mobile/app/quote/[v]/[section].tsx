import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Badge, Bot, Btn, C, Card, Field, Icon, Pills, Row, Screen, T, go } from "@/ui";
import { gbp, submitEnquiry, vert } from "@shared/core.ts";
import { quoteOffers } from "@shared/data.ts";
const extra = (s: string): [string, string, string[]] => /car|breakdown|fleet/i.test(s) ? ["Registration", "AB23 CDE", ["Any", "Comprehensive", "Third party"]] : /energy|broadband/i.test(s) ? ["Current provider", "Who supplies you now?", ["Any", "12 months", "24 months"]] : /sim|mobile/i.test(s) ? ["Data you need", "60 GB", ["Any", "SIM only", "With a phone"]] : /mortgage/i.test(s) ? ["Amount to borrow", "£250,000", ["Any", "2-year fix", "5-year fix"]] : ["Anything we should know?", "Optional", ["Any", "As soon as possible", "This month"]];
export default function Quote() {
  const { v, section } = useLocalSearchParams<{ v: string; section: string }>(), [ph, hint, opts] = extra(section);
  const [pc, setPc] = useState("SW11 4NJ"), [x, setX] = useState(""), [o, setO] = useState(opts[0]), [step, setStep] = useState<"form" | "wait" | "done">("form"), [sel, setSel] = useState(0);
  useEffect(() => { if (step === "wait") { const t = setTimeout(() => setStep("done"), 1500); return () => clearTimeout(t); } }, [step]);
  const offers = quoteOffers(section), big = offers[0].price >= 400;
  return <Screen title={section} sub={`Compare in ${vert(v)?.name ?? "TaapCraft"}`} tab="Home" footer={step === "done" ? <Btn t={`Continue with ${offers[sel].partner}`} on={() => go(`/order/${submitEnquiry(`${v}/${section}`, `${section}: ${offers[sel].partner}`, offers[sel].price)}`)} /> : undefined}>
    {step === "form" && <><Card style={{ gap: 14 }}><Row g={12}><Bot s={50} /><T s={15} style={{ flex: 1 }}>A few details and I'll compare our partners for you.</T></Row><Field label="Postcode" autoCapitalize="characters" value={pc} onChangeText={setPc} /><Field label={ph} placeholder={hint} value={x} onChangeText={setX} /><View style={{ gap: 8 }}><T s={13.5} w={700}>Preference</T><Pills items={opts} val={o} on={setO} style={{ marginHorizontal: -12 }} /></View><Btn t="Compare now" disabled={pc.trim().length < 5} on={() => setStep("wait")} /></Card><T s={12.5} c={C.sub} center>Comparing is free and won't affect your credit score.</T></>}
    {step === "wait" && <View style={{ alignItems: "center", gap: 16, paddingVertical: 70 }}><Bot s={110} full /><ActivityIndicator color={C.teal} /><T s={17} w={800}>Comparing partners...</T></View>}
    {step === "done" && <>{offers.map((f, i) => <Card key={f.partner} on={() => setSel(i)} style={{ borderWidth: 2, borderColor: i === sel ? C.teal : C.line, gap: 8 }}><Row style={{ justifyContent: "space-between" }}><Badge t={f.label} tone={["green", "purple", "blue"][i] as "green"} /><Icon n={i === sel ? "checkmark-circle" : "ellipse-outline"} s={24} c={i === sel ? C.teal : C.sub} /></Row><Row style={{ justifyContent: "space-between" }}><View><T s={17} w={800}>{f.partner}</T><T s={13} c={C.sub}>{f.tag}</T></View><View style={{ alignItems: "flex-end" }}><T s={21} w={800}>{gbp(f.price, big ? 0 : 2)}</T><T s={12.5} c={C.sub}>{f.unit}</T></View></Row></Card>)}<Btn kind="ghost" t="Change my details" on={() => setStep("form")} /></>}
  </Screen>;
}
