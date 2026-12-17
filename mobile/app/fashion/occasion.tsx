import { View } from "react-native";
import { HScroll, Section, go } from "@/ui";
import { Banner, Mini, Page, SearchBar, Shot, TaapiCard, Tiles } from "@/parts";
import { edits } from "@/looks";
export default function Occasion() { const e = (k: string) => `/fashion/edit/${k}`; return <Page><Banner img="satin" t="Find the perfect look for every occasion" sub="Curated outfits and styling ideas." cta="Shop by Occasion" on={() => go("/fashion/edits?set=Popular occasions")} h={176} /><SearchBar ph="Search occasions, outfits or styles" />
  <Tiles items={[["Wedding Guest", "heart-circle", "#e11d48", e("Wedding Guest")], ["Party", "wine", "#2563eb", e("Party")], ["Workwear", "briefcase", "#f59e0b", e("Workwear")], ["Holiday", "airplane", "#7c3aed", e("Holiday")]]} />
  <Section t="Popular occasions" on={() => go("/fashion/edits?set=Popular occasions")}><HScroll gap={8}>{["Wedding", "Date Night", "Office", "Weekend Away"].map((k) => <Shot key={k} img={edits[k].img} t={k} w={100} on={() => go(e(k))} />)}</HScroll></Section>
  <Section t="Complete the look"><HScroll gap={9}>{["satin", "heels", "sbag", "earrings"].map((i) => <View key={i} style={{ width: 122 }}><Mini id={i} w="100%" /></View>)}</HScroll></Section>
  <TaapiCard t="AskTaapi Fashion Stylist" sub="Tell me your occasion, dress code and vibe. I'll create the perfect look for you." q="/fashion/stylist" btn="Try Now" /></Page>; }
