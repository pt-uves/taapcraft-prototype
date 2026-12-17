import { View } from "react-native";
import { Btn, C, Card, Empty, Held, HScroll, Icon, Img, Line, Qty, Row, Screen, Section, T, Tile, go, useStore } from "@/ui";
import { byId, fmtDay, fmtTime, gbp, linePrice, setQty, totals, visible } from "@shared/core.ts";
export default function Basket() {
  const s = useStore((x) => x), t = totals(s.basket);
  const groups = [...new Set(s.basket.map((b) => byId(b.listingId)?.seller ?? ""))];
  if (!s.basket.length) return <Screen title="Basket" tab="Home"><Empty icon="basket-outline" t="Your basket is empty" sub="Products, bookings and tickets all sit here together." cta="Start exploring" on={() => go("/categories")} /><Section t="Popular now"><HScroll>{visible(s).filter((l) => l.was).slice(0, 6).map((l) => <Tile key={l.id} l={l} w={170} />)}</HScroll></Section></Screen>;
  return <Screen title="Basket" sub={`${t.count} item${t.count > 1 ? "s" : ""} from ${groups.length} seller${groups.length > 1 ? "s" : ""}`} tab="Home" gap={12} footer={<Btn t={`Checkout, ${gbp(t.total)}`} on={() => go("/checkout")} />}>
    {groups.map((g) => <Card key={g} style={{ gap: 12 }}><Row><Icon n="storefront-outline" s={17} c={C.purple} /><T w={800}>{g}</T></Row>{s.basket.filter((b) => byId(b.listingId)?.seller === g).map((b) => { const l = byId(b.listingId)!; return <Row key={b.key} g={12} style={{ alignItems: "flex-start" }}><Img n={l.img} style={{ width: 70, height: 70, borderRadius: 14 }} /><View style={{ flex: 1, gap: 2 }}><T s={15} w={700}>{l.title}</T><T s={12.5} c={C.sub}>{[b.option, b.date && `${fmtDay(b.date)}, ${fmtTime(b.date)}`].filter(Boolean).join(" • ")}</T><Row style={{ justifyContent: "space-between", marginTop: 4 }}><T s={15.5} w={800}>{gbp(linePrice(b) * b.qty)}</T><Qty q={b.qty} max={l.stock} on={(n) => setQty(b.key, n)} /></Row></View></Row>; })}</Card>)}
    <Card style={{ gap: 8 }}><Sum a="Items" b={gbp(t.items)} /><Sum a="Delivery" b={t.delivery ? gbp(t.delivery) : "Free"} /><Line /><Sum a="Total" b={gbp(t.total)} big /></Card><Held t="One payment for everything. Each seller is paid only when their part is delivered or confirmed." />
  </Screen>;
}
export const Sum = ({ a, b, big }: { a: string; b: string; big?: boolean }) => <Row style={{ justifyContent: "space-between" }}><T s={big ? 17 : 14.5} w={big ? 800 : 500} c={big ? C.ink : C.sub}>{a}</T><T s={big ? 19 : 14.5} w={big ? 800 : 700}>{b}</T></Row>;
