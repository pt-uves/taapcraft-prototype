// Outfits, edits and occasions for Fashion. Each entry points at real listings so every look can be bought.
export type Look = { id: string; t: string; n: string; img: string; items: string[]; price: number; was: number; in: string[] };
export const looks: Look[] = [
  { id: "monday", t: "Power Monday Look", n: "3-piece look", img: "coat", items: ["blazerset", "sbag", "heels"], price: 129, was: 165, in: ["For You", "Based on My Wardrobe"] },
  { id: "brunch", t: "Brunch Ready Look", n: "2-piece look", img: "floral", items: ["floral", "earrings"], price: 89, was: 119, in: ["For You", "Seasonal"] },
  { id: "weekend", t: "Weekend Chic Look", n: "3-piece look", img: "jeans", items: ["jeans", "lounge", "boots"], price: 110, was: 149, in: ["For You", "Trendy"] },
  { id: "bold", t: "Bold Stripe Look", n: "2-piece look", img: "model2", items: ["widelegs", "boots"], price: 124, was: 178, in: ["Trendy"] },
  { id: "date", t: "Date Night Look", n: "3-piece look", img: "satin", items: ["satin", "heels", "earrings"], price: 139, was: 156, in: ["Seasonal", "Based on My Wardrobe"] },
];
/** Body types and edits. Photos show clothes only. */
export const edits: Record<string, { img: string; sub: string; items: string[] }> = {
  Petite: { img: "f5", sub: "Cropped lengths and high waists", items: ["floral", "jeans", "blazerset", "heels"] }, Tall: { img: "model2", sub: "Longer inside legs and sleeves", items: ["widelegs", "satin", "jeans", "boots"] }, Curvy: { img: "floral", sub: "Cuts that define the waist", items: ["floral", "satin", "embroidered", "blazerset"] }, Maternity: { img: "maternity", sub: "Soft stretch for every stage", items: ["matdress", "lounge", "sbag"] }, Athletic: { img: "model1", sub: "Structure through the shoulder", items: ["lounge", "blazerset", "jeans", "airmax"] },
  "Zendaya Style": { img: "coat", sub: "Sharp tailoring, clean lines", items: ["blazerset", "widelegs", "heels", "sbag"] }, "Hailey Edit": { img: "jeans", sub: "Off-duty basics", items: ["jeans", "lounge", "boots", "sunnies"] }, "Rihanna Vibes": { img: "bag2", sub: "One loud piece, worn well", items: ["satin", "sbag", "heels"] }, "Deepika Glam": { img: "earrings", sub: "Occasion dressing with shine", items: ["embroidered", "earrings", "heels"] }, "Harry Styles": { img: "blazer", sub: "Relaxed suits and colour", items: ["suit", "boots", "bomber"] },
  "Wedding Guest": { img: "wedding", sub: "Polished, never white", items: ["satin", "heels", "sbag", "earrings"] }, Party: { img: "band", sub: "Made for late nights", items: ["widelegs", "heels", "earrings"] }, Workwear: { img: "man1", sub: "Meeting ready", items: ["blazerset", "navysuit", "boots"] }, Holiday: { img: "beach", sub: "Pack light, look good", items: ["floral", "sunnies", "cap"] },
  Wedding: { img: "flowers", sub: "From ceremony to last dance", items: ["satin", "suit", "heels", "earrings"] }, "Date Night": { img: "dinner", sub: "Easy but considered", items: ["satin", "heels", "sbag"] }, Office: { img: "office2", sub: "Five days, five looks", items: ["blazerset", "navysuit", "sbag"] }, "Weekend Away": { img: "model3", sub: "Carry-on only", items: ["jeans", "lounge", "boots", "gymbag"] },
};
export const bodyTypes = ["Petite", "Tall", "Curvy", "Maternity", "Athletic"], celebs = ["Zendaya Style", "Hailey Edit", "Rihanna Vibes", "Deepika Glam", "Harry Styles"];
