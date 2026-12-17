import { Screen } from "@/ui";
import { TaapiCard, Tiles } from "@/parts";
import { propertyServices } from "@/screens/property";
export default function Services() { return <Screen title="Property services" sub="Everything for the move" tab="Home"><Tiles items={[...propertyServices, ["Mortgages", "card", "#0d9488", "/quote/property/Mortgages"], ["Storage", "archive", "#7c3aed", "/quote/property/Storage"], ["Valuation", "trending-up", "#16a34a", "/quote/property/Valuation"]]} n={3} h={94} /><TaapiCard t="AskTaapi Property" sub="Give me your moving date and I'll line up every quote." q="Find me a flat to rent" /></Screen>; }
