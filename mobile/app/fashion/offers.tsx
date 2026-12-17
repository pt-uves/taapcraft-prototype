import { Grid, Screen, useStore } from "@/ui";
import { visible } from "@shared/core.ts";
export default function Offers() { const ls = visible(useStore((x) => x)).filter((l) => l.v === "fashion" && l.was); return <Screen title="Fashion offers" sub={`${ls.length} price drops`} tab="Home"><Grid ls={ls} /></Screen>; }
