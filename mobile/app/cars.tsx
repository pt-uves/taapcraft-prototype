import { useLocalSearchParams } from "expo-router";
import { Empty, LRow, Screen, T, go } from "@/ui";
import { byId } from "@shared/core.ts";
export default function Cars() { const ls = (useLocalSearchParams<{ ids?: string }>().ids ?? "").split(",").map((i) => byId(i)).filter((l) => !!l);
  return <Screen title="Cars for you" sub={`${ls.length} match${ls.length === 1 ? "" : "es"}, powered by carwow`} tab="Home" gap={11}>{ls.length ? ls.map((l) => <LRow key={l.id} l={l} />) : <Empty icon="car-outline" t="No cars match" sub="Widen your search." cta="Back to Motors" on={() => go("/v/motors")} />}<T s={12.5} center>Enquiring is free. The dealer replies in your messages.</T></Screen>; }
