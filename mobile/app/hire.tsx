import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Avatar, Btn, C, Card, Field, Pills, Row, Screen, T, back, toast } from "@/ui";
import { View } from "react-native";
import { set } from "@shared/core.ts";
import { people } from "@shared/data.ts";
export default function Hire() { const { to } = useLocalSearchParams<{ to: string }>(), u = Object.values(people).find((p) => p.name === to) ?? people.marco, [k, setK] = useState("One reel"), [m, setM] = useState(""), [b, setB] = useState("300"), me = u.id === "jack";
  return <Screen title="Hire Me" tab="Social" footer={<Btn t={me ? "This is your own page" : "Send offer"} disabled={me || !m.trim() || !(+b > 0)} on={() => { set((s) => ({ hires: [{ to: u.name, what: `${k}: ${m}`, at: new Date().toISOString() }, ...s.hires] })); toast(`Offer sent to ${u.name.split(" ")[0]}`); back(); }} />}><Card><Row g={14}><Avatar n={u.img} s={72} ring /><View style={{ flex: 1 }}><T s={19} w={800}>{u.name}</T><T s={13} c={C.sub}>{u.followers} followers</T><T s={13}>{u.bio}</T></View></Row></Card><View style={{ gap: 8 }}><T w={700}>What do you need?</T><Pills items={["One reel", "Three reels", "Event", "Photo set"]} val={k} on={setK} /></View><Field label="Tell them about it" multiline value={m} onChangeText={setM} /><Field label="Your budget (£)" keyboardType="number-pad" value={b} onChangeText={setB} /></Screen>; }
