import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Empty, Grid, Pills, Screen, useStore } from "@/ui";
import { Two } from "@/parts";
import { lives } from "@/live";
import { LiveCard } from "@/screens/goods";
import { visible } from "@shared/core.ts";
const tabs = ["Live Now", "Auctions", "Deals"];
export default function LiveList() { const p = useLocalSearchParams<{ tab?: string }>(), [t, setT] = useState(tabs.includes(p.tab ?? "") ? p.tab! : tabs[0]), deals = visible(useStore((s) => s)).filter((l) => l.v === "buysell" && l.was);
  return <Screen title="Live Shopping" sub="Watch, ask, bid and buy" tab="Home"><Pills fit items={tabs} val={t} on={setT} />{t === "Deals" ? (deals.length ? <Grid ls={deals} /> : <Empty icon="pricetag-outline" t="No deals right now" sub="Check back soon." />) : <Two>{lives.filter((l) => t === "Live Now" || l.auction).map((l) => <LiveCard key={l.id} l={l} w="48.6%" />)}</Two>}</Screen>; }
