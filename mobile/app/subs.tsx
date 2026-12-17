import { useState } from "react";
import { View } from "react-native";
import { Badge, Btn, C, Card, Grad, G, Icon, Row, Screen, T, toast } from "@/ui";
import { gbp } from "@shared/core.ts";
import { subsList } from "@/spend";
export default function Subs() { const [flag, setFlag] = useState<string[]>([]), total = subsList.reduce((a, s) => a + s[1], 0), save = subsList.filter((s) => flag.includes(s[0])).reduce((a, s) => a + s[1], 0);
  return <Screen title="Subscriptions" tab="AskTaapi" gap={12}><Grad c={G.hero} style={{ borderRadius: 24, padding: 18 }}><T c="#dfe6ff">Every month</T><T s={32} w={800} c="#fff">{gbp(total)}</T><T w={600} c={C.aqua}>{save ? `${gbp(save)} a month saved if you cancel ${flag.length}` : "2 not used in the last month"}</T></Grad>
    {subsList.map(([n, p, i, used]) => { const on = flag.includes(n); return <Card key={n}><Row g={12}><View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: C.violet, alignItems: "center", justifyContent: "center" }}><Icon n={i} c={C.purple} /></View><View style={{ flex: 1, gap: 4 }}><T s={15.5} w={800}>{n}</T><Badge t={used ? "Used this week" : "Not used lately"} tone={used ? "green" : "amber"} /></View><View style={{ alignItems: "flex-end", gap: 6 }}><T w={800}>{gbp(p)}</T><Btn small kind={on ? "cta" : "ghost"} t={on ? "Reminder set" : "Remind to cancel"} on={() => { setFlag(on ? flag.filter((x) => x !== n) : [...flag, n]); if (!on) toast("We'll remind you before it renews"); }} /></View></Row></Card>; })}
    <T s={12.5} c={C.sub} center>Taapi can't cancel for you. Your bank connection is read only.</T></Screen>; }
