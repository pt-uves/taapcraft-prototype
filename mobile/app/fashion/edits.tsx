import { useLocalSearchParams } from "expo-router";
import { Screen, go } from "@/ui";
import { Shot, Two } from "@/parts";
import { bodyTypes, celebs, edits } from "@/looks";
const sets: Record<string, string[]> = { "Shop by body type": bodyTypes, "Shop by celebrity": celebs };
export default function Edits() { const { set = "Popular occasions" } = useLocalSearchParams<{ set?: string }>(); return <Screen title={set} tab="Home"><Two>{(sets[set] ?? Object.keys(edits).filter((k) => !bodyTypes.includes(k) && !celebs.includes(k))).map((n) => <Shot key={n} img={edits[n].img} t={n} sub={edits[n].sub} w="48.6%" h={190} on={() => go(`/fashion/edit/${n}`)} />)}</Two></Screen>; }
