import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Btn, C, Card, Empty, Field, Held, Icon, Img, Line, Row, Screen, Section, Sheet, T, go, toast, useStore } from "@/ui";
import { byId, checkout, gbp, linePrice, totals } from "@shared/core.ts";
import { Sum } from "./basket";
const pays = [["logo-apple", "Apple Pay"], ["logo-google", "Google Pay"], ["card-outline", "Visa ending 4242"]];
export default function Checkout() {
  const s = useStore((x) => x), t = totals(s.basket), [pay, setPay] = useState(pays[0][1]), [addr, setAddr] = useState("14 Queen's Gate, London SW7 5EX"), [edit, setEdit] = useState(false), [draft, setDraft] = useState(addr), [busy, setBusy] = useState(false);
  if (!s.basket.length && !busy) return <Screen title="Checkout"><Empty icon="basket-outline" t="Nothing to check out" sub="Add something to your basket first." cta="Browse" on={() => go("/categories")} /></Screen>;
  const submit = () => { setBusy(true); setTimeout(() => { const o = checkout(pay, addr); if (o) router.replace(`/success?id=${o.id}` as never); else { setBusy(false); toast("Your basket changed. Please check it."); } }, 1300); };
  return <Screen title="Checkout" sub="Secured by Ryft" noBar footer={<Btn t={busy ? "Confirming..." : `Confirm and pay ${gbp(t.total)}`} disabled={busy} icon={busy ? undefined : "lock-closed"} on={submit} />}>
    <Section t="Deliver to"><Card on={() => { setDraft(addr); setEdit(true); }}><Row g={12}><Icon n="location" s={24} c={C.purple} /><View style={{ flex: 1 }}><T w={800} s={15}>Home</T><T c={C.sub} s={13}>{addr}</T></View><T w={700} c={C.link}>Change</T></Row></Card></Section>
    <Section t="Pay with">{pays.map(([i, n]) => <Card key={n} on={() => setPay(n)} style={{ borderWidth: 2, borderColor: pay === n ? C.teal : C.line }}><Row g={12}><Icon n={i} s={24} /><T s={15.5} w={700} style={{ flex: 1 }}>{n}</T><Icon n={pay === n ? "radio-button-on" : "radio-button-off"} c={pay === n ? C.teal : C.sub} /></Row></Card>)}</Section>
    <Section t="Your order"><Card style={{ gap: 11 }}>{s.basket.map((b) => { const l = byId(b.listingId); return l && <Row key={b.key} g={10}><Img n={l.img} style={{ width: 42, height: 42, borderRadius: 10 }} /><View style={{ flex: 1 }}><T w={700} lines={1}>{l.title}</T><T s={12} c={C.sub}>{l.seller} • x{b.qty}</T></View><T w={700}>{gbp(linePrice(b) * b.qty)}</T></Row>; })}<Line /><Sum a="Delivery" b={t.delivery ? gbp(t.delivery) : "Free"} /><Sum a="Total" b={gbp(t.total)} big /></Card></Section>
    <Held />{busy && <ActivityIndicator color={C.teal} />}
    <Sheet open={edit} close={() => setEdit(false)} title="Delivery address"><Field label="Address" value={draft} onChangeText={setDraft} multiline /><Btn t="Save address" disabled={draft.trim().length < 8} on={() => { setAddr(draft.trim()); setEdit(false); }} /></Sheet>
  </Screen>;
}
