import { View } from "react-native";
import { HScroll, Row, Section, go } from "@/ui";
import { Banner, Mini, Page, SearchBar, Shot, TaapiCard, Tiles } from "@/parts";
import { bodyTypes, celebs, edits } from "@/looks";
export const EditRow = ({ t, names }: { t: string; names: string[] }) => <Section t={t} on={() => go(`/fashion/edits?set=${t}`)}><HScroll gap={8}>{names.map((n) => <Shot key={n} img={edits[n].img} t={n} on={() => go(`/fashion/edit/${n}`)} />)}</HScroll></Section>;
export default function Fashion() {
  return <Page><Banner img="stylist" icon="shirt-outline" t="Fashion" sub="Outfits, your wardrobe, styling advice and shopping, all in one place." cta="Try AskTaapi Fashion" on={() => go("/fashion/stylist")} h={166} /><SearchBar ph="Search for outfits, brands, styles and more" />
    <Tiles items={[["Women", "woman", "#e11d48", "/list/fashion?cat=Women"], ["Men", "man", "#2563eb", "/list/fashion?cat=Men"], ["Kids", "happy", "#f59e0b", "/list/fashion?cat=Kids"], ["My Wardrobe", "file-tray-full", "#16a34a", "/fashion/wardrobe"], ["Occasion", "calendar", "#7c3aed", "/fashion/occasion"], ["Brands", "pricetag", "#9333ea", "/brands"], ["Offers", "gift", "#e11d48", "/fashion/offers"], ["AskTaapi Stylist", "sparkles", "#7c3aed", "/fashion/stylist"]]} />
    <EditRow t="Shop by body type" names={bodyTypes} /><EditRow t="Shop by celebrity" names={celebs} />
    <Section t="Trending looks" on={() => go("/list/fashion?cat=Women")}><HScroll gap={9}>{["floral", "blazerset", "embroidered", "heels", "satin"].map((i) => <View key={i} style={{ width: 118 }}><Mini id={i} w="100%" /></View>)}</HScroll></Section>
    <Row><Shot img="perfume" t="Beauty" w="48.6%" h={84} on={() => go("/v/beauty")} /><Shot img="model1" t="New in" w="48.6%" h={84} on={() => go("/list/fashion")} /></Row>
    <TaapiCard t="AskTaapi Fashion Stylist" sub="Your AI style partner for outfit ideas, wardrobe planning, styling advice and more." q="/fashion/stylist" /></Page>;
}
