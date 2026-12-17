import { useState } from "react";
import { View } from "react-native";
import { Badge, Btn, C, Card, Field, Grad, Icon, Img, Row, Screen, Section, Sheet, T, toast, useStore } from "@/ui";
import { applyVendor, set } from "@shared/core.ts";
export default function Food() {
  const sug = useStore((s) => s.suggestions);
  const [pop, setPop] = useState(true), [join, setJoin] = useState(false), [q, setQ] = useState(""), [f, setF] = useState({ name: "", owner: "", email: "" });
  const ok = f.name.trim() && f.owner.trim() && /\S+@\S+\.\S+/.test(f.email);
  return <Screen title="Food" sub="Coming soon to TaapCraft" tab="Home">
    <View style={{ height: 210, borderRadius: 24, overflow: "hidden" }}><Img n="dinner" style={{ width: "100%", height: "100%" }} /><Grad h={false} c={["rgba(8,12,50,0)", "rgba(8,12,50,.9)"]} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, justifyContent: "flex-end", padding: 16 }}><Badge t="Coming soon" tone="purple" /><T s={23} w={800} c="#fff" style={{ marginTop: 6 }}>Restaurants and takeaways are on their way</T></Grad></View>
    <Card><Row g={12}><Icon n="storefront" s={28} c={C.teal} /><View style={{ flex: 1 }}><T s={16} w={800}>Run a restaurant or takeaway?</T><T c={C.sub} s={13}>Sign up now and be live on day one.</T></View></Row><Btn t="Sign up as a food provider" on={() => setJoin(true)} style={{ marginTop: 12 }} /></Card>
    <Section t="Who should we invite?"><Field placeholder="Restaurant name and area" value={q} onChangeText={setQ} label="Suggest a favourite" /><Btn t="Send suggestion" kind="ghost" disabled={!q.trim()} on={() => { set((s) => ({ suggestions: [q.trim(), ...s.suggestions] })); setQ(""); toast("Thanks, we'll invite them"); }} />
      {sug.map((x, i) => <Row key={x + i} g={10} style={{ paddingVertical: 4 }}><Icon n="restaurant-outline" s={18} c={C.purple} /><T w={600} style={{ flex: 1 }}>{x}</T><T s={12.5} c={C.sub}>Suggested</T></Row>)}</Section>
    <Sheet open={pop} close={() => setPop(false)} title="Food is coming soon"><Img n="food" style={{ width: "100%", height: 150, borderRadius: 18 }} /><T s={15} c={C.sub}>We're signing up restaurants and takeaways across London. Run one? Join today. Love one? Tell us who to invite.</T><Btn t="Sign up as a provider" on={() => { setPop(false); setJoin(true); }} /><Btn t="Suggest a restaurant" kind="ghost" on={() => setPop(false)} /></Sheet>
    <Sheet open={join} close={() => setJoin(false)} title="Join as a food provider"><Field label="Business name" value={f.name} onChangeText={(name) => setF({ ...f, name })} /><Field label="Your name" value={f.owner} onChangeText={(owner) => setF({ ...f, owner })} /><Field label="Email" keyboardType="email-address" autoCapitalize="none" value={f.email} onChangeText={(email) => setF({ ...f, email })} /><Btn t="Send application" disabled={!ok} on={() => { applyVendor({ ...f, category: "Food", area: "London", type: "To confirm" }); setJoin(false); toast("Application sent"); setF({ name: "", owner: "", email: "" }); }} /></Sheet>
  </Screen>;
}
