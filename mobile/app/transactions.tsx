import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { C, Card, Icon, Pills, Row, Screen, T, Line } from "@/ui";
import { View } from "react-native";
import { day, fmtDay, gbp } from "@shared/core.ts";
import { cats, txns } from "@/spend";
export default function Tx() { const p = useLocalSearchParams<{ cat?: string }>(), [c, setC] = useState(p.cat || "All"), r = txns.filter((t) => c === "All" || t[1] === c);
  return <Screen title="Transactions" sub="Read only, from your connected banks" tab="AskTaapi"><Pills items={["All", ...cats.map((x) => x[0])]} val={c} on={setC} /><Card>{r.map(([n, k, a, d, i], x) => <View key={n}>{x > 0 && <Line />}<Row g={12} style={{ paddingVertical: 11 }}><View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.lilac, alignItems: "center", justifyContent: "center" }}><Icon n={i} s={19} c={C.purple} /></View><View style={{ flex: 1 }}><T s={15} w={700}>{n}</T><T s={12.5} c={C.sub}>{k} • {fmtDay(day(-d))}</T></View><T s={15} w={800}>{gbp(a)}</T></Row></View>)}</Card></Screen>; }
