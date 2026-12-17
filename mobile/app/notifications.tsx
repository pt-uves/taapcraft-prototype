import { useEffect } from "react";
import { View } from "react-native";
import { C, Card, Empty, Icon, Row, Screen, T, go, useStore } from "@/ui";
import { ago, set } from "@shared/core.ts";
const toApp: Record<string, string> = { "/vendor/orders": "/biz-orders", "/vendor/quotes": "/biz-bookings" };
export default function Notes() {
  const s = useStore((x) => x), to = s.business ? "vendor" : "customer", ns = s.notes.filter((n) => n.to === to);
  useEffect(() => { const t = setTimeout(() => set((x) => ({ notes: x.notes.map((n) => (n.to === to ? { ...n, read: true } : n)) })), 1500); return () => clearTimeout(t); }, [to]);
  return <Screen title="Notifications" gap={10} tab={s.business ? "Dashboard" : "Home"}>{ns.length ? ns.map((n) => <Card key={n.id} on={() => go(toApp[n.href] ?? n.href)} style={!n.read && { backgroundColor: "#f0fbff", borderColor: "#b8e4f5" }}><Row g={12}><View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: C.violet, alignItems: "center", justifyContent: "center" }}><Icon n={n.icon} s={20} c={C.purple} /></View><View style={{ flex: 1 }}><T w={800} s={15}>{n.title}</T><T s={13} c={C.sub}>{n.body}</T></View><T s={12} c={C.sub}>{ago(n.at)}</T></Row></Card>) : <Empty icon="notifications-outline" t="You're all caught up" sub="Orders, bookings and reminders show up here." />}</Screen>;
}
