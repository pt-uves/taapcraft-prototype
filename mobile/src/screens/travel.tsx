import { View } from "react-native";
import { Bot, Btn, C, Card, HScroll, Icon, Row, Section, T, Tap, go, useStore } from "@/ui";
import { Banner, Feats, Page, SearchBar, Shot, TaapiCard, Tiles, Two } from "@/parts";
import { plans } from "@/trip";
export default function Travel() {
  const trips = useStore((s) => s.trips);
  return <Page><Banner img="santorini" icon="airplane" t="Travel" sub="Plan, book and manage your entire trip on TaapCraft." h={132} />
    <Card style={{ gap: 11 }}><Row g={11}><Bot s={46} /><View style={{ flex: 1 }}><T s={16} w={800}>Let's plan it together</T><T s={12.5} c={C.sub}>Share a photo, a place or an idea.</T></View></Row><Tap on={() => go("/travel/planner?k=rome")} label={plans[0].prompt} style={{ backgroundColor: C.lilac, borderRadius: 16, padding: 12 }}><Row><T s={13.5} style={{ flex: 1 }}>{plans[0].prompt}</T><Icon n="mic-outline" s={20} /></Row></Tap><Btn small kind="blue" icon="sparkles" t="Plan with Ask Taapi" on={() => go("/travel/planner")} /></Card>
    <SearchBar ph="Search holidays, flights, hotels or Ask Taapi..." />
    <Tiles h={116} items={[["Route Planner Holiday", "map", "#0d9488", "/travel/planner", "cliff"], ["Adventure Organised Tour", "trail-sign", "#7c3aed", "/list/travel?cat=Closed tours", "hike"], ["Package Holidays", "umbrella", "#ea580c", "/list/travel?cat=Packages", "beach"], ["Sports & Events Holidays", "trophy", "#e11d48", "/list/travel?cat=Sports & events", "stadium"], ["Cruises Holidays", "boat", "#2563eb", "/list/travel?cat=Cruises", "cruise"], ["Flights", "airplane", "#7c3aed", "/list/travel?cat=Flights", "plane"], ["Hotel", "business", "#2563eb", "/list/travel?cat=Hotels", "hotel3"], ["Transport", "bus", "#16a34a", "/list/travel?cat=Transfers", "driving"]]} />
    <Shot img="orlando" t="Disney" sub="Parks, hotels and tickets in one basket" w="100%" h={110} icon="sparkles" on={() => go("/travel/disney")} />
    <Section t="Featured Travel Deals" more="See all" on={() => go("/list/travel")}><Feats ids={["mal7", "wdw7"]} /></Section>
    <Section t="Popular for you" more="See all" on={() => go("/list/travel?cat=City breaks")}><HScroll gap={10}><Shot img="rome2" t="Rome" w={122} h={128} on={() => go("/travel/compare?k=rome")} /><Shot img="barcelona" t="Barcelona" w={122} h={128} on={() => go("/group")} /><Shot img="santorini" t="Santorini" w={122} h={128} on={() => go("/travel/compare?k=santorini")} /></HScroll></Section>
    <Two><Card on={() => go("/group")} style={{ width: "48.6%", gap: 4 }}><Icon n="people" s={28} c={C.teal} /><T s={15} w={800}>Group Trips</T><T s={12.5} c={C.sub}>Plan, split and book with friends</T></Card><Card on={() => go("/trips")} style={{ width: "48.6%", gap: 4 }}><Icon n="briefcase" s={28} c={C.purple} /><T s={15} w={800}>My Trips</T><T s={12.5} c={C.sub}>{trips.length} booked, documents inside</T></Card></Two>
    <TaapiCard t="AskTaapi Travel" sub="Plan your perfect trip, build an itinerary and book together." q="/group" btn="Plan a group trip" /></Page>;
}
