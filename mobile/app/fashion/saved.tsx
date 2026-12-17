import { Empty, Screen, go, useStore } from "@/ui";
import { Two } from "@/parts";
import { looks } from "@/looks";
import { LookCard } from "./stylist";
export default function SavedLooks() { const ids = useStore((s) => s.looks), ls = looks.filter((l) => ids.includes(l.id)); return <Screen title="Saved looks" tab="Home">{ls.length ? <Two>{ls.map((l) => <LookCard key={l.id} l={l} />)}</Two> : <Empty icon="heart-outline" t="No saved looks" sub="Tap the heart on a look to keep it." cta="See looks" on={() => go("/fashion/stylist")} />}</Screen>; }
