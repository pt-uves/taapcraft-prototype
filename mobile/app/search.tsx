import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Bot, C, Card, Empty, Field, LRow, Pills, Row, Screen, Section, T, go, useStore } from "@/ui";
import { search } from "@shared/core.ts";
import { people } from "@shared/data.ts";
import { VTile } from "./index";
export default function Search() {
  const p = useLocalSearchParams<{ q?: string }>(), [q, setQ] = useState(p.q ?? ""), [f, setF] = useState("All"), s = useStore((x) => x), hits = search(q, s);
  const ppl = q.trim().length > 1 ? Object.values(people).filter((p) => `${p.name} ${p.handle}`.toLowerCase().includes(q.toLowerCase())) : [];
  const shown = hits.filter((l) => f === "All" || (f === "Products" ? l.kind === "product" : f === "Services" ? l.kind === "service" : l.kind === "booking"));
  return <Screen title="Search" tab="Home"><Field autoFocus={!p.q} placeholder="Products, services, places, people" value={q} onChangeText={setQ} returnKeyType="search" />
    {q.trim().length < 2 ? <><Section t="Popular searches"><Pills items={["Trainers", "Plumber", "Hotel", "Gift", "Car", "Padel"]} val="" on={setQ} /></Section><Section t="Browse"><View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: "2%", rowGap: 9 }}>{["travel", "experiences", "local", "buysell", "shopping", "beauty", "motors", "property", "utilities", "legal"].map((k) => <VTile key={k} k={k} />)}</View></Section></> : <>
      <Pills items={["All", "Products", "Services", "Bookings"]} val={f} on={setF} />
      {ppl.map((p) => <Card key={p.id} on={() => go(`/person/${p.id}`)}><Row g={12}><T s={15} w={800} style={{ flex: 1 }}>{p.name}</T><T c={C.sub}>@{p.handle}</T></Row></Card>)}
      <View style={{ gap: 10 }}>{shown.slice(0, 20).map((l) => <LRow key={l.id} l={l} />)}</View>
      {!shown.length && !ppl.length && <Empty icon="search" t={`No results for "${q}"`} sub="Try fewer words, or let Taapi look for you." />}
      <Card on={() => go(`/chat-ai?q=${q}`)}><Row g={12}><Bot s={42} /><T s={15} w={700} style={{ flex: 1 }}>Ask Taapi about "{q}"</T></Row></Card></>}
  </Screen>;
}
