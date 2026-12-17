import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Badge, Btn, C, Icon, Row, Screen, T, Tap, toast, useStore } from "@/ui";
import { SkyHead, Title } from "@/parts";
import { bookGroup } from "@/group";
import { set } from "@shared/core.ts";
const ways = [["organiser", "Organiser pays", "Free", "One person pays the full amount. We'll give you a free group tracker to see who owes what.", ["One payment from the organiser", "Free bill tracker and payment status", "Share links and send reminders"], C.teal], ["each", "Everyone pays individually", "£0.20 per person", "Each person pays their own share directly from their linked Visa or Mastercard.", ["Split equally or choose custom amounts", "Each person's card is charged", "Booking confirms when all payments are in"], C.purple]] as const;
export default function GroupPay() { const [w, setW] = useState<"organiser" | "each">("organiser"), n = useStore((s) => s.group.length), [busy, setBusy] = useState(false);
  const next = () => { if (w === "each") { set({ groupPay: "each" }); router.replace("/group/split" as never); return; } setBusy(true); setTimeout(() => { bookGroup(n, "TaapCraft Card"); set({ groupPay: "organiser" }); toast("Paid in full. Trip booked."); router.replace("/group/split" as never); }, 1100); };
  return <Screen tab="Home" head={<SkyHead />} footer={<Btn kind="blue" t={busy ? "Paying..." : "Continue to payment"} icon="arrow-forward" disabled={busy} on={next} />}><Title icon="card-outline" tint="#0d9488" t="TaapCraft Pay" sub="Choose how you'd like to pay for this booking." />
    {ways.map(([k, t, tag, sub, pts, c]) => <Tap key={k} on={() => setW(k)} label={t} style={{ borderRadius: 22, borderWidth: 2.5, borderColor: w === k ? c : C.line, backgroundColor: "#fff", padding: 15, gap: 10 }}><Row g={12} style={{ alignItems: "flex-start" }}><Icon n="people" s={32} c={c} /><View style={{ flex: 1, gap: 6 }}><T s={17} w={800}>{t}</T><Badge t={tag} tone={k === "each" ? "purple" : "green"} /><T s={13.5} c="#343b60">{sub}</T></View><Icon n={w === k ? "radio-button-on" : "radio-button-off"} s={25} c={w === k ? c : C.sub} /></Row>{pts.map((p) => <Row key={p} g={9}><Icon n="checkmark" s={20} c="#16a34a" /><T s={14}>{p}</T></Row>)}</Tap>)}</Screen>; }
