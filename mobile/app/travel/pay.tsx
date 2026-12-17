import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Btn, C, Card, Icon, Line, Row, Screen, T, toast } from "@/ui";
import { Choice, Steps } from "@/parts";
import { extras, lineTotal, planOf } from "@/trip";
import { bookTrip, gbp, price } from "@shared/core.ts";
const ways = [["TaapCraft Card", "card", "Your connected payment method"], ["Apple Pay", "logo-apple", ""], ["Google Pay", "logo-google", ""], ["Other card", "card-outline", ""]];
export default function Pay() {
  const q = useLocalSearchParams<{ k?: string; ids?: string }>(), p = planOf(q.k), ids = (q.ids ?? "").split(","), lines = [...p.lines, ...extras].filter((l, i, a) => ids.includes(l.id) && a.findIndex((x) => x.id === l.id) === i), total = lines.reduce((a, l) => a + lineTotal(l), 0), [w, setW] = useState(ways[0][0]), [busy, setBusy] = useState(false);
  const pay = () => { setBusy(true); setTimeout(() => { const o = bookTrip(lines.map((l) => ({ id: l.id, qty: l.qty })), w, { title: `${p.name} Getaway`, place: p.place, img: p.img, dates: p.dates, people: 2, total, days: p.days, items: lines.map(({ icon, t, sub, ref }) => ({ icon, t, sub, ref })) }); toast("Trip booked"); router.replace(`/trips?id=${o?.id ?? ""}` as never); }, 1100); };
  return <Screen title="Secure Checkout" tab="AskTaapi" footer={<Btn kind="purple" icon="lock-closed" t={busy ? "Paying..." : `Pay ${gbp(total, 0)}`} disabled={busy || !lines.length} on={pay} />}><Steps items={["Trip", "Payment", "Confirm"]} at={1} tint={C.purple} />
    <T s={19} w={800}>Review and pay</T><Card style={{ gap: 11 }}>{lines.map((l) => <Row key={l.id} g={10}><Icon n={l.icon} s={21} c={C.purple} /><T s={14.5} style={{ flex: 1 }}>{l.t}{l.qty > 1 ? ` (x${l.qty})` : ""}</T><T w={700}>{price(lineTotal(l))}</T></Row>)}<Line /><Row style={{ justifyContent: "space-between" }}><T s={16} w={800}>Total to pay</T><T s={22} w={800}>{gbp(total, 0)}</T></Row></Card>
    {ways.map(([n, i, sub]) => <Choice key={n} icon={i} t={n} sub={sub || undefined} on={w === n} tint={C.purple} tap={() => setW(n)} />)}
    <Row g={11} style={{ backgroundColor: C.violet, borderRadius: 18, padding: 13 }}><Icon n="shield-checkmark" s={27} c={C.purple} /><View style={{ flex: 1 }}><T w={800}>ATOL / Supplier Protection</T><T s={12.5} c="#343b60">Your bookings are protected with our travel partners and regulated providers.</T></View></Row></Screen>;
}
