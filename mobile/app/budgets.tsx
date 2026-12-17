import { useState } from "react";
import { View } from "react-native";
import { C, Card, Icon, IconBtn, Row, Screen, T } from "@/ui";
import { gbp } from "@shared/core.ts";
import { cats, spend } from "@/spend";
export default function Budgets() { const [b, setB] = useState([1000, 450, 400, 400, 300]), rows = spend["This month"].rows;
  return <Screen title="My budgets" sub="This month" tab="AskTaapi" gap={12}>{cats.map(([n, i, c], k) => { const r = rows[k] / b[k], over = r > 1; return <Card key={n} style={{ gap: 10 }}><Row g={10}><Icon n={i} s={21} c={c} /><T s={16} w={800} style={{ flex: 1 }}>{n}</T><IconBtn n="remove-circle-outline" label={`Lower ${n} budget`} on={() => setB(b.map((x, j) => (j === k ? Math.max(50, x - 50) : x)))} /><T w={800}>{gbp(b[k], 0)}</T><IconBtn n="add-circle-outline" label={`Raise ${n} budget`} on={() => setB(b.map((x, j) => (j === k ? x + 50 : x)))} /></Row><View style={{ height: 10, borderRadius: 5, backgroundColor: C.lilac, overflow: "hidden" }}><View style={{ width: `${Math.min(100, r * 100)}%`, height: 10, borderRadius: 5, backgroundColor: over ? C.red : c }} /></View><T s={13} w={600} c={over ? C.red : C.sub}>{over ? `${gbp(rows[k] - b[k], 0)} over budget` : `${gbp(b[k] - rows[k], 0)} left of ${gbp(b[k], 0)}`}</T></Card>; })}</Screen>; }
