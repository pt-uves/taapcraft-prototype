import { useState } from "react";
import { View } from "react-native";
import { Bot, Btn, C, Card, Field, Icon, Menu, Pills, Row, Screen, T, Tap, Toggle, useStore } from "@/ui";
import { set } from "@shared/core.ts";
import { people } from "@shared/data.ts";
import { Social, enter } from "./login";
const likes = ["Travel", "Food", "Fashion", "Fitness", "Tech", "Home", "Cars", "Gaming", "Beauty", "Family", "Music", "Football"];
export default function Signup() {
  const [n, setN] = useState(0), [f, setF] = useState({ name: "", email: "", pw: "", user: "" }), [pick, setPick] = useState<string[]>([]), [why, setWhy] = useState("Buy and explore"), con = useStore((s) => s.connected);
  const taken = Object.values(people).some((p) => p.handle === f.user.toLowerCase()), userOk = /^[a-z0-9._]{3,20}$/i.test(f.user) && !taken;
  const ok = [f.name.trim() && /\S+@\S+\.\S+/.test(f.email) && f.pw.length >= 8, userOk, pick.length > 0, true][n];
  return <Screen title={["Create your account", "Choose a username", "What do you love?", "Let Taapi help more"][n]} sub={`Step ${n + 1} of 4`} noBar footer={<View style={{ gap: 8 }}><Btn t={n === 3 ? "Finish" : "Continue"} disabled={!ok} on={() => (n === 3 ? enter() : setN(n + 1))} />{n > 0 && <Btn kind="ghost" t="Go back" on={() => setN(n - 1)} />}</View>}>
    <Row g={6}>{[0, 1, 2, 3].map((i) => <View key={i} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= n ? C.teal : "#d8def0" }} />)}</Row>
    {n === 0 && <><Field label="Full name" value={f.name} onChangeText={(name) => setF({ ...f, name })} /><Field label="Email" keyboardType="email-address" autoCapitalize="none" value={f.email} onChangeText={(email) => setF({ ...f, email })} /><Field label="Password" secureTextEntry value={f.pw} onChangeText={(pw) => setF({ ...f, pw })} hint="At least 8 characters" /><View style={{ gap: 8 }}><T s={13.5} w={700}>I'm here to</T><Pills items={["Buy and explore", "Sell or offer services"]} val={why} on={setWhy} /><T s={12.5} c={C.sub}>One account does both. You can switch any time.</T></View><Social on={() => setN(1)} /></>}
    {n === 1 && <><T s={15} c={C.sub}>This is your name across TaapCraft, including your social profile.</T><Field label="Username" autoCapitalize="none" value={f.user} onChangeText={(user) => setF({ ...f, user: user.trim() })} placeholder="yourname" />{f.user.length > 2 && <Row><Icon n={userOk ? "checkmark-circle" : "close-circle"} c={userOk ? C.green : C.red} /><T w={700} c={userOk ? C.green : C.red}>{userOk ? `@${f.user} is available` : taken ? "That one is taken" : "Use letters, numbers, dots or underscores"}</T></Row>}</>}
    {n === 2 && <Row wrap g={10}>{likes.map((l) => { const on = pick.includes(l); return <Tap key={l} label={l} on={() => setPick(on ? pick.filter((x) => x !== l) : [...pick, l])} style={{ paddingHorizontal: 18, height: 46, justifyContent: "center", borderRadius: 23, backgroundColor: on ? C.mint : "#fff", borderWidth: 1, borderColor: on ? C.teal : C.line }}><T s={15} w={700}>{l}</T></Tap>; })}</Row>}
    {n === 3 && <><Row g={12}><Bot s={60} /><T s={15} style={{ flex: 1 }}>Connect accounts so I can spot renewals, bills and bookings. Read only, and you can disconnect at any time.</T></Row><Card>{([["bank", "Bank", "Through Plaid, read only", "card"], ["email", "Email", "Gmail or Outlook, read only", "mail"], ["calendar", "Phone calendar", "To plan around you", "calendar"]] as const).map(([k, t, s, i]) => <Menu key={k} icon={i} t={t} sub={s} right={<Toggle label={t} v={con[k]} on={() => set({ connected: { ...con, [k]: !con[k] } })} />} />)}</Card></>}
  </Screen>;
}
