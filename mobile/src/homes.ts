// Facts shown on property cards. Keyed by listing id, with a fallback for the rest.
import type { Listing } from "@shared/data.ts";
const facts: Record<string, [beds: number, baths: number, parking: number, sqft: number, photos: string[]]> = {
  maple: [3, 2, 1, 1200, ["house1", "livingroom", "kitchen", "bathroom", "bedroom", "garden"]], detached: [4, 3, 2, 2150, ["house5", "kitchen2", "dining", "bedroom"]], town: [3, 2, 1, 1280, ["house4", "livingroom", "bathroom"]],
  battersea: [2, 1, 1, 760, ["flat2", "flat1", "kitchen", "bathroom"]], prop1: [4, 3, 2, 1980, ["house3", "dining", "bedroom"]],
};
export const home = (l: Listing) => { const [beds, baths, parking, sqft, photos] = facts[l.id] ?? [/one|double room/i.test(l.title) ? 1 : /two/i.test(l.title) ? 2 : 5, /villa/i.test(l.title) ? 4 : 1, /flat|apartment|room/i.test(l.title) ? 0 : 2, /villa/i.test(l.title) ? 4100 : 690, [l.img, "livingroom", "bathroom"]]; return { beds, baths, parking, sqft, photos }; };
export const homePrice = (l: Listing) => `£${l.price.toLocaleString("en-GB")}${l.unit === "month" ? " pcm" : ""}`;
