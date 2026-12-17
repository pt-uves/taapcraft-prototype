import { View } from "react-native";
import { Badge, C, Card, Icon, Img, Row, Screen, T } from "@/ui";
import { verticals } from "@shared/data.ts";
import { openVertical } from "./index";
export default function All() {
  return <Screen title="All of TaapCraft" sub={`${verticals.length} marketplaces, one basket`} tab="Home" gap={11}>
    {verticals.map((v) => <Card key={v.key} p={9} on={() => openVertical(v.key)}><Row g={12}><Img n={v.img} style={{ width: 74, height: 62, borderRadius: 14 }} /><View style={{ flex: 1 }}><T s={16} w={800}>{v.name}</T><T s={12.5} c={C.sub} lines={2}>{v.sub}</T></View>{v.supply === "soon" ? <Badge t="Coming soon" tone="purple" /> : <Icon n="chevron-forward" />}</Row></Card>)}
  </Screen>;
}
