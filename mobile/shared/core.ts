// Framework-free demo store. Both apps import it; on the web they share one localStorage key, so they stay in sync.
import { listings as seedListings, verticals, type Listing, type Source, type Kind, type PersonId } from "./data.ts";

export type Status = "Placed" | "Confirmed" | "In progress" | "Dispatched" | "Completed" | "Cancelled" | "Refund requested" | "Refunded" | "Enquiry sent";
export type Funds = "Held" | "Released" | "Refunded" | "None";
export type BasketLine = { key: string; listingId: string; qty: number; option?: string; date?: string; priceOverride?: number };
export type OrderItem = {
  id: string; listingId: string; title: string; img: string; v: string; price: number; qty: number; option?: string; date?: string;
  sellerId: string; seller: string; source: Source; kind: Kind; status: Status; feePct: number; fee: number; funds: Funds; tracking?: string; prev?: Status;
};
export type Order = { id: string; customer: string; customerImg: string; at: string; items: OrderItem[]; delivery: number; total: number; payment: string; address: string };
export type Quote = { id: string; listingId: string; title: string; sellerId: string; customer: string; customerImg: string; at: string; details: string; status: "New" | "Sent" | "Accepted" | "Declined"; price?: number; note?: string };
export type Vendor = { id: string; name: string; owner: string; email: string; img: string; category: string; area: string; status: "Verified" | "Pending" | "Suspended" | "Rejected"; joined: string; type: string };
export type User = { id: string; name: string; handle: string; email: string; img: string; area: string; joined: string; status: "Active" | "Suspended"; mode: "Consumer" | "Consumer + Business" };
export type Comment = { by: string; text: string };
export type Post = { id: string; by: PersonId; at: string; img: string; text: string; place?: string; likes: number; liked?: boolean; saved?: boolean; comments: Comment[]; tags: string[]; reel?: boolean; status: "Live" | "Reported" | "Removed"; reason?: string; repostOf?: string };
export type Plan = { id: string; by: PersonId; title: string; img: string; date: string; place: string; going: number; spots: number; joined?: boolean; about: string; listingId?: string; chatId?: string; cat?: string; tags?: string[]; points?: string[]; invited?: boolean; who?: string; area?: string };
export type TripItem = { icon: string; t: string; sub: string; ref: string };
export type Trip = { id: string; title: string; place: string; img: string; dates: string; people: number; total: number; items: TripItem[]; days: string[]; status: "Confirmed" | "Change requested" | "Cancellation requested" };
export type Msg = { id: string; by: string; text: string; at: string; cards?: string[]; plan?: boolean; poll?: { q: string; opts: { t: string; votes: number; mine?: boolean }[] }; split?: boolean; img?: string };
export type Chat = { id: string; name: string; members: string[]; img: string; group?: boolean; unread: number; msgs: Msg[] };
export type LogItem = { id: string; name: string; detail: string; icon: string; tint: string; due: string; kind: string; cost: string; from: string; link: string; remind: boolean };
export type CalItem = { id: string; title: string; kind: string; img: string; at: string; tone: "mint" | "lilac" };
export type Note = { id: string; title: string; body: string; at: string; icon: string; href: string; read?: boolean; to: "customer" | "vendor" };
export type Region = { name: string; live: boolean; users: number; vendors: number };
export type Audit = { id: string; at: string; who: string; what: string };
export type Booking = { id: string; partner: string; customer: string; what: string; at: string; value: number; status: "Confirmed" | "Pending" | "Cancelled"; notes: string[] };
export type Recon = { id: string; at: string; source: string; ours: number; theirs: number; resolved: boolean };
export type Bill = { id: string; title: string; total: number; people: { name: string; img: string; paid: boolean }[] };
export type Journal = { id: string; at: string; mood: string; text: string };
export type Goal = { id: string; title: string; steps: { t: string; done: boolean }[] };

export type State = {
  v: number; signedIn: boolean; business: boolean; region: string;
  basket: BasketLine[]; orders: Order[]; listings: Listing[]; quotes: Quote[]; vendors: Vendor[]; users: User[];
  posts: Post[]; plans: Plan[]; chats: Chat[]; log: LogItem[]; cal: CalItem[]; notes: Note[]; saved: string[]; following: string[];
  regions: Region[]; waitlist: { name: string; region: string; kind: string; at: string }[]; suggestions: string[];
  fees: Record<string, number>; weights: Record<string, number>; nativeFirst: boolean; audit: Audit[]; crm: Booking[]; recon: Recon[]; bills: Bill[];
  connected: Record<string, boolean>; prefs: Record<string, boolean>; journal: Journal[]; goals: Goal[];
  askHistory: { id: string; title: string; at: string }[]; payoutsDone: Record<string, number>; aiBudget: Record<string, number>; hires: { to: string; what: string; at: string }[];
  roles: { name: string; email: string; role: string }[];
  persona: string; trips: Trip[]; group: { name: string; img: string; paid: boolean }[]; groupPay: "organiser" | "each" | ""; bowling: { name: string; img: string; state: "Paid" | "Pending payment" | "To pay" }[];
  wardrobe: { t: string; img: string; cat: string }[]; looks: string[]; emojis: number; me: { name: string; place: string; bio: string }; votes: Record<string, string>; pop: { name: string; style: string; img: string; size: number } | null; linked: string[];
};

const DAY = 864e5;
/** ISO date, `days` from today at hour `h`. Seeds are relative so the demo never looks stale. */
export const day = (days: number, h = 10, m = 0) => { const d = new Date(Date.now() + days * DAY); d.setHours(h, m, 0, 0); return d.toISOString(); };
export const r2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;
export const gbp = (x: number, dp = 2) => "£" + x.toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });
export const price = (x: number) => gbp(x, Number.isInteger(x) ? 0 : 2);
export const fmtDay = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
export const daysTo = (iso: string) => Math.ceil((+new Date(iso) - Date.now()) / DAY);
export const dueIn = (iso: string) => { const d = daysTo(iso); return d < 0 ? "Overdue" : d === 0 ? "Today" : d === 1 ? "Tomorrow" : d < 45 ? `${d} days` : `${Math.round(d / 30)} months`; };
export const ago = (iso: string) => { const m = Math.max(0, Math.round((Date.now() - +new Date(iso)) / 6e4)); return m < 1 ? "now" : m < 60 ? `${m}m` : m < 1440 ? `${Math.round(m / 60)}h` : `${Math.round(m / 1440)}d`; };
let seq = 0;
export const uid = (p = "x") => `${p}${Date.now().toString(36)}${(seq++).toString(36)}`;

const seedFees: Record<string, number> = { travel: 9, experiences: 10, taxis: 8, motors: 6, property: 5, jobs: 0, local: 12, buysell: 8, shopping: 10, beauty: 10, legal: 12, gaming: 10, fashion: 10, parking: 8, pets: 10, homegarden: 10, fitness: 9, education: 8, utilities: 5, business: 10, food: 0 };

function item(id: string, l: Listing, qty: number, status: Status, date?: string, fees = seedFees): OrderItem {
  const feePct = fees[l.v] ?? 10;
  const funds: Funds = status === "Completed" ? "Released" : status === "Refunded" || status === "Cancelled" ? "Refunded" : status === "Enquiry sent" ? "None" : "Held";
  return { id, listingId: l.id, title: l.title, img: l.img, v: l.v, price: l.price, qty, option: l.options?.[0], date, sellerId: l.sellerId, seller: l.seller, source: l.source, kind: l.kind, status, feePct, fee: r2(l.price * qty * feePct / 100), funds };
}

export function seed(): State {
  const L = (id: string) => seedListings.find((l) => l.id === id)!;
  const O = (id: string, customer: string, img: string, d: number, items: OrderItem[], delivery = 0): Order =>
    ({ id, customer, customerImg: img, at: day(d, 11, 20), items, delivery, total: r2(items.reduce((a, i) => a + i.price * i.qty, 0) + delivery), payment: "Visa ending 4242", address: "14 Queen's Gate, London SW7 5EX" });
  const names: [string, string][] = [["Sarah Bennett", "f2"], ["Omar Malik", "m1"], ["Giulia Rossi", "f1"], ["James Cole", "m4"], ["Priya Nair", "f3"], ["Tom Hughes", "m2"]];
  const hist: Order[] = [];
  const pool = ["giftbox", "class", "valet", "clean", "plumber", "nike", "wheel", "electrician", "cream", "concert", "will", "jacktrainer", "headphones", "hotel-london", "padel", "dress"];
  for (let i = 0; i < 34; i++) {
    const [c, img] = names[i % names.length], l = L(pool[(i * 5) % pool.length]);
    hist.push(O(`TC-${10310 - i}`, c, img, -(4 + i), [item(`h${i}`, l, 1 + (i % 3 === 0 ? 1 : 0), i % 11 === 7 ? "Refunded" : "Completed", day(-(3 + i)))], l.source === "native" && l.kind === "product" ? 3.95 : 0));
  }
  // Steady trade for the vendor we demo, so its charts have a shape.
  ["giftbox", "pastrybox", "class", "giftbox", "giftbox", "class", "pastrybox", "giftbox", "class", "giftbox", "pastrybox", "giftbox", "class", "giftbox", "giftbox", "class", "pastrybox", "giftbox", "giftbox", "class"].forEach((k, i) => {
    const [c, img] = names[(i * 5 + 1) % names.length], l = L(k);
    hist.push(O(`TC-${10405 - i}`, c, img, -(3 + Math.floor(i * 1.35)), [item(`b${i}`, l, 1 + (i * 7) % 3, "Completed", l.kind === "product" ? undefined : day(-(2 + Math.floor(i * 1.35))))], l.kind === "product" ? 3.95 : 0));
  });
  return {
    persona: "Productive & Friendly", groupPay: "", emojis: 8, looks: ["monday"], me: { name: "Jack Anderson", place: "London, UK", bio: "Travel lover • Content creator • Living life to the fullest." }, votes: {}, pop: null, linked: ["Banking", "Shopping", "Holidays", "Bills", "Calendar", "TaapCraft"],
    group: [["Ahmed", "m1", 1], ["Sara", "f3", 1], ["Aisha", "f2", 1], ["Imran", "m3", 0], ["Zara", "f7", 0], ["Yusuf", "m4", 0]].map(([name, img, paid]) => ({ name: `${name}`, img: `${img}`, paid: !!paid })),
    bowling: [{ name: "Rahul", img: "m2", state: "Paid" }, { name: "Aisha", img: "f2", state: "Paid" }, { name: "Omar", img: "m1", state: "Pending payment" }, { name: "You", img: "jack", state: "To pay" }],
    wardrobe: ([["Blazers", "blazer", 6], ["Dresses", "floral", 8], ["Jeans", "jeans", 5], ["Bags", "bag2", 4]] as const).flatMap(([cat, img, n]) => Array.from({ length: n }, (_, i) => ({ cat, t: `${cat.slice(0, cat === "Dresses" ? -2 : -1)} ${i + 1}`, img: ({ Blazers: ["blazer", "man2", "coat"], Dresses: ["floral", "dress", "satin"], Jeans: ["jeans", "model2"], Bags: ["bag2", "bag3", "handbag"] } as Record<string, string[]>)[cat][i % (cat === "Jeans" ? 2 : 3)] ?? img }))),
    trips: [{ id: "TC-28461", title: "Dubai Holiday", place: "Dubai, UAE", img: "dubai", dates: "12–19 April 2027", people: 2, total: 1240, status: "Confirmed", days: ["Arrive, private transfer, evening by the marina", "Old town and spice market", "Desert safari and dinner", "Beach day", "Tower viewing deck at sunset", "Free day", "Fly home"], items: [{ icon: "airplane", t: "Flights", sub: "London (LHR) to Dubai (DXB)", ref: "EK7TR2" }, { icon: "bed", t: "Hotel", sub: "Palm Court Resort, 7 nights", ref: "HT4410" }, { icon: "car", t: "Transfers", sub: "Private car, both ways", ref: "TF2093" }] }],
    v: 7, signedIn: true, business: false, region: "London", basket: [],
    orders: [
      O("TC-10482", "Jack Anderson", "jack", -1, [{ ...item("a1", L("nike"), 1, "Dispatched"), tracking: "SS 4471 0098 GB" }]),
      O("TC-10479", "Sarah Bennett", "f2", -1, [item("a2", L("giftbox"), 2, "Placed")], 3.95),
      O("TC-10476", "Tom Hughes", "m2", -2, [item("a3", L("class"), 2, "Confirmed", day(4, 10))]),
      O("TC-10471", "Omar Malik", "m1", -2, [item("a4", L("jacktrainer"), 1, "Placed")], 3.95),
      O("TC-10468", "Jack Anderson", "jack", -5, [item("a5", L("dubai-pkg"), 2, "Confirmed", day(24, 9))]),
      O("TC-10455", "Jack Anderson", "jack", -6, [item("a6", L("football"), 2, "Confirmed", day(4, 15))]),
      O("TC-10441", "Giulia Rossi", "f1", -3, [{ ...item("a7", L("giftbox"), 1, "In progress") }], 3.95),
      O("TC-10433", "Priya Nair", "f3", -4, [{ ...item("a8", L("valet"), 1, "Refund requested", day(-2, 13)), prev: "Confirmed" }]),
      O("TC-10420", "Jack Anderson", "jack", -9, [item("a9", L("electrician"), 1, "Completed", day(-7))]),
      ...hist,
    ],
    listings: seedListings.map((l) => ({ ...l })),
    quotes: [
      { id: "q1", listingId: "catering", title: "Event catering", sellerId: "v-bakery", customer: "Omar Malik", customerImg: "m1", at: day(-1, 15), details: "Engagement party for 45 guests in Hackney, Saturday afternoon. Two vegan guests.", status: "New" },
      { id: "q2", listingId: "catering", title: "Event catering", sellerId: "v-bakery", customer: "Priya Nair", customerImg: "f3", at: day(-3, 9), details: "Office breakfast for 30 people near Liverpool Street.", status: "Sent", price: 285, note: "Pastries, fruit and coffee. Delivered by 8:15 am." },
    ],
    vendors: [
      { id: "v-bakery", name: "The London Bakery", owner: "Emma Clarke", email: "emma@londonbakery.example", img: "bakery", category: "Events & catering", area: "Notting Hill", status: "Verified", joined: day(-210), type: "Limited company" },
      { id: "v-jack", name: "Jack's Shop", owner: "Jack Anderson", email: "jack@jacksshop.example", img: "jack", category: "Buy & Sell", area: "Battersea", status: "Verified", joined: day(-120), type: "Sole trader" },
      { id: "v-flow", name: "FlowRight Plumbing", owner: "Daniel Price", email: "hello@flowright.example", img: "plumber", category: "Plumbers", area: "Hackney", status: "Verified", joined: day(-160), type: "Limited company" },
      { id: "v-spark", name: "Bright Spark Electrical", owner: "Nadia Khan", email: "team@brightspark.example", img: "electrician", category: "Electricians", area: "Camden", status: "Verified", joined: day(-98), type: "Limited company" },
      { id: "v-clean", name: "Fresh Nest Cleaning", owner: "Ana Costa", email: "ana@freshnest.example", img: "cleaning", category: "Cleaners", area: "Islington", status: "Verified", joined: day(-75), type: "Sole trader" },
      { id: "v-legal", name: "Harper & Stone Solicitors", owner: "Rebecca Stone", email: "office@harperstone.example", img: "legal", category: "Legal Services", area: "Holborn", status: "Verified", joined: day(-60), type: "Partnership" },
      { id: "v-hair", name: "Studio Nine Hair", owner: "Mia Turner", email: "book@studionine.example", img: "hair", category: "Beauty & hair", area: "Soho", status: "Verified", joined: day(-44), type: "Sole trader" },
      { id: "v-retro", name: "Retro Finds", owner: "James Cole", email: "james@retrofinds.example", img: "camera", category: "Buy & Sell", area: "Brixton", status: "Verified", joined: day(-30), type: "Individual" },
      { id: "v-giulia", name: "Giulia's Wardrobe", owner: "Giulia Rossi", email: "giulia@wardrobe.example", img: "f1", category: "Buy & Sell", area: "Chelsea", status: "Verified", joined: day(-28), type: "Individual" },
      { id: "v-build", name: "Cornerstone Builds", owner: "Liam Walsh", email: "liam@cornerstone.example", img: "builder", category: "Builders", area: "Ealing", status: "Verified", joined: day(-21), type: "Limited company" },
      ...([["v-mplumb", "Manchester Plumbing", "Adam Reid", "plumber", "Plumbers", "Manchester"], ["v-spotless", "Spotless Cleaning", "Maria Lopez", "cleaning", "Cleaners", "Salford"], ["v-nwbuild", "Northwest Builders", "Karl Hughes", "builder", "Builders", "Manchester"], ["v-lounge", "The Hair Lounge", "Chloe Grant", "hair", "Beauty & hair", "Manchester"], ["v-glow", "Glow Beauty Clinic", "Amira Saleh", "facial", "Beauty & hair", "Stockport"], ["v-paws", "Happy Paws Grooming", "Ben Walker", "groom", "Pets", "Manchester"], ["v-vet", "City Vet Clinic", "Dr Helen Moss", "vet", "Pets", "Stockport"], ["v-kick", "KickZoneUK", "Riaz Ahmed", "sneaker7", "Buy & Sell", "Manchester"], ["v-cafe", "The Local Café", "Grace Doyle", "cafe", "Events & catering", "Manchester"]] as const).map(([id, name, owner, img, category, area], i) => ({ id, name, owner, email: `hello@${id.slice(2)}.example`, img, category, area, status: "Verified" as const, joined: day(-18 + i), type: "Limited company" })),
      { id: "v-p1", name: "Bloom Street Florist", owner: "Hannah Lee", email: "hannah@bloomstreet.example", img: "plant", category: "Gifts", area: "Shoreditch", status: "Pending", joined: day(-1), type: "Sole trader" },
      { id: "v-p2", name: "Kings Road Barbers", owner: "Yusuf Demir", email: "yusuf@kingsroad.example", img: "barber", category: "Beauty & hair", area: "Chelsea", status: "Pending", joined: day(-2), type: "Limited company" },
      { id: "v-p3", name: "Swift Removals", owner: "Carl Evans", email: "carl@swiftremovals.example", img: "moving", category: "Removals", area: "Lewisham", status: "Pending", joined: day(-3), type: "Limited company" },
    ],
    users: [
      { id: "jack", name: "Jack Anderson", handle: "jackanderson", email: "jack@mail.example", img: "jack", area: "Battersea, London", joined: day(-180), status: "Active", mode: "Consumer + Business" },
      { id: "giulia", name: "Giulia Rossi", handle: "giulia.rossi", email: "giulia@mail.example", img: "f1", area: "Chelsea, London", joined: day(-140), status: "Active", mode: "Consumer + Business" },
      { id: "marco", name: "Marco Bianchi", handle: "marcobianchi", email: "marco@mail.example", img: "m3", area: "Mayfair, London", joined: day(-131), status: "Active", mode: "Consumer" },
      { id: "sarah", name: "Sarah Bennett", handle: "sarahb", email: "sarah@mail.example", img: "f2", area: "Richmond, London", joined: day(-90), status: "Active", mode: "Consumer" },
      { id: "omar", name: "Omar Malik", handle: "omar.m", email: "omar@mail.example", img: "m1", area: "Hackney, London", joined: day(-64), status: "Active", mode: "Consumer" },
      { id: "james", name: "James Cole", handle: "jamescole", email: "jamesc@mail.example", img: "m4", area: "Brixton, London", joined: day(-48), status: "Active", mode: "Consumer + Business" },
      { id: "priya", name: "Priya Nair", handle: "priyan", email: "priya.n@mail.example", img: "f3", area: "Stratford, London", joined: day(-20), status: "Active", mode: "Consumer" },
      { id: "tom", name: "Tom Hughes", handle: "tomh", email: "tom@mail.example", img: "m2", area: "Clapham, London", joined: day(-12), status: "Suspended", mode: "Consumer" },
    ],
    posts: [
      { id: "z1", by: "zara", at: day(0, 7, 40), img: "towerdusk", text: "Sunset in London 🌇 #Travel #London #TaapCraftMoments", place: "London", likes: 12400, comments: [{ by: "Giulia Rossi", text: "That sky!" }, { by: "James Myers", text: "Where was this taken?" }], tags: ["eye"], reel: true, status: "Live" },
      { id: "z2", by: "morgan", at: day(-3, 10), img: "kitchen", text: "Our kitchen makeover is finally done! Brass details, warm tones and so many good finds...", likes: 3400, comments: [{ by: "Emma Clarke", text: "Obsessed with the lights" }], tags: ["pendant", "brasstap"], reel: true, status: "Live" },
      { id: "z3", by: "aspinal", at: day(0, 8), img: "bag3", text: "Timeless craftsmanship, designed for every occasion. #AspinalOfLondon #LuxuryBags #TaapCraft", place: "London", likes: 1200, comments: [{ by: "Giulia Rossi", text: "On my list" }], tags: ["sbag"], status: "Live" },
      { id: "z4", by: "sophie", at: day(0, 8, 5), img: "pizza", text: "Found this incredible Italian restaurant in London! 🍕 #LondonEats #ItalianFood #TaapCraft", place: "London", likes: 1204, comments: [{ by: "Omar Malik", text: "Take me next time" }], tags: [], status: "Live" },
      { id: "z5", by: "sarah", at: day(-1, 15), img: "puppy", text: "Sunny days and puppy walks make everything better! 🐾💜", likes: 2100, comments: [], tags: ["fullgroom"], status: "Live" },
      { id: "f1", by: "faisal", at: day(-2, 13), img: "pasta", text: "Best lunch in town, no contest.", likes: 890, comments: [], tags: [], status: "Live" },
      { id: "f2", by: "faisal", at: day(-3, 13), img: "burger", text: "Yes, I finished it.", likes: 2210, comments: [], tags: [], reel: true, status: "Live" },
      { id: "f3", by: "faisal", at: day(-5, 13), img: "amalfi", text: "Hidden gem on the coast road.", likes: 980, comments: [], tags: [], status: "Live" },
      { id: "y1", by: "jmyers", at: day(-1, 6), img: "runner", text: "Sunrise miles with the running club.", likes: 34200, comments: [], tags: ["pegasus"], reel: true, status: "Live" },
      { id: "y2", by: "jmyers", at: day(-4, 6), img: "santorini", text: "Five days, one carry-on.", likes: 51800, comments: [], tags: ["sant5"], status: "Live" },
      { id: "q1", by: "cafe", at: day(-1, 8), img: "latte", text: "Flat whites all round. Weekend brunch £12.95.", place: "Manchester", likes: 620, comments: [], tags: ["beans"], status: "Live" },
      { id: "q2", by: "cafe", at: day(-2, 8), img: "cupcake", text: "Fresh from the oven this morning.", likes: 510, comments: [], tags: [], reel: true, status: "Live" },
      { id: "n1", by: "nikeuk", at: day(-1, 9), img: "shoe5", text: "Air Max 270. New colours this week.", likes: 41200, comments: [], tags: ["airmax"], status: "Live" },
      { id: "n2", by: "nikeuk", at: day(-2, 9), img: "runner", text: "Run Club is back on Tuesdays.", likes: 29800, comments: [], tags: ["pegasus"], reel: true, status: "Live" },
      { id: "p1", by: "giulia", at: day(0, 8, 10), img: "amalfi", text: "Asked Taapi for three nights by the sea under £300 and got this. Still smiling.", place: "Amalfi Coast", likes: 1240, comments: [{ by: "Sarah Bennett", text: "Booking this for spring!" }, { by: "Omar Malik", text: "Which hotel was it?" }], tags: ["sunnies", "dress"], status: "Live" },
      { id: "r1", by: "jack", at: day(-1, 18), img: "shoe4", text: "New Nike trainers now in MyShop! 👟✨", likes: 482, comments: [{ by: "James Cole", text: "Size 9 left?" }], tags: ["jacktrainer"], reel: true, status: "Live" },
      { id: "p2", by: "bakery", at: day(-1, 7), img: "croissant", text: "First trays out of the oven. Gift boxes are back for the season.", place: "Notting Hill", likes: 2310, comments: [{ by: "Giulia Rossi", text: "Saving me one please" }], tags: ["giftbox", "class"], status: "Live" },
      { id: "r2", by: "marco", at: day(-1, 20), img: "car4", text: "Sunday drive, city to coast.", likes: 8912, comments: [], tags: ["sunnies", "watch"], reel: true, status: "Live" },
      { id: "p3", by: "omar", at: day(-2, 12), img: "tennis", text: "Looking for two more for padel this weekend. Beginners welcome.", place: "Canary Wharf", likes: 96, comments: [{ by: "Jack Anderson", text: "I'm in." }], tags: ["padel"], status: "Live" },
      { id: "r3", by: "giulia", at: day(-2, 19), img: "makeup", text: "Five-minute morning face. Everything is tagged.", likes: 3120, comments: [{ by: "Priya Nair", text: "The cream is so good" }], tags: ["makeup", "cream"], reel: true, status: "Live" },
      { id: "p4", by: "sarah", at: day(-3, 16), img: "london3", text: "Family day on the river, planned in the group chat with Taapi.", place: "Westminster", likes: 341, comments: [], tags: ["wheel"], status: "Live" },
      { id: "r4", by: "marco", at: day(-4, 21), img: "dance", text: "Duet this one with me on Social Entertainment.", likes: 15400, comments: [], tags: ["headphones"], reel: true, status: "Live" },
      { id: "p5", by: "james", at: day(-4, 9), img: "bags", text: "Designer bags, message me off the app for half price!!!", likes: 2, comments: [], tags: [], status: "Reported", reason: "Possible scam: asks buyers to pay outside TaapCraft" },
      { id: "p6", by: "marco", at: day(-5, 9), img: "gym", text: "Miracle supplement, guaranteed results in three days.", likes: 41, comments: [], tags: [], status: "Reported", reason: "Misleading health claim" },
    ],
    plans: [
      { id: "jf", by: "omar", title: "5-a-side Football", img: "football", date: day(3, 17), place: "Manchester", going: 6, spots: 4, cat: "Sports", about: "Friendly five-a-side under the lights. Bibs and ball provided.", tags: ["Sport", "Active", "Social"] },
      { id: "jh", by: "sarah", title: "Hike to Kinder Scout", img: "hike", date: day(4, 9), place: "Peak District (45 miles)", going: 8, spots: 4, cat: "Fitness", about: "A steady 13 km loop with a pub lunch at the end.", tags: ["Outdoors", "Active"], invited: true },
      { id: "jb", by: "giulia", title: "Brunch in the City", img: "brunch", date: day(4, 11, 30), place: "Manchester", going: 4, spots: 4, cat: "Food & Drink", about: "New people, good coffee and far too many pancakes.", tags: ["Food", "Social"], invited: true },
      { id: "jp", by: "faisal", title: "Padel – Beginners & All Levels", img: "tennis", date: day(3, 18), place: "Manchester Padel Club", going: 7, spots: 5, cat: "Sports", about: "Join me for a fun padel session. All levels welcome, meet new people and get active!", tags: ["Sport", "Active", "Social", "Beginners"], points: ["All equipment provided", "Friendly and social", "All levels welcome", "A great way to meet new people"], invited: true },
      { id: "jr", by: "zara", title: "Saturday Rooftop Brunch", img: "dinner", date: day(3, 12), place: "London", going: 9, spots: 6, cat: "Food & Drink", about: "Skyline views and a long table. Everyone pays their own share.", tags: ["Food", "Social"] },
      { id: "j1", by: "giulia", title: "Dinner in Notting Hill", img: "restaurant", date: day(3, 19), place: "Notting Hill, London", going: 14, spots: 6, about: "Long table, good food, new faces. Everyone pays their own share." },
      { id: "j2", by: "omar", title: "Padel this weekend", img: "tennis", date: day(4, 10), place: "Canary Wharf, London", going: 3, spots: 2, about: "Friendly doubles. Beginners welcome, rackets included.", listingId: "padel" },
      { id: "j3", by: "bakery", title: "Sourdough baking class", img: "bread", date: day(5, 10), place: "The London Bakery, London", going: 21, spots: 4, about: "Two hours in our kitchen. Take your loaf home.", listingId: "class" },
      { id: "j4", by: "marco", title: "Supercar meetup", img: "car1", date: day(11, 10), place: "Battersea, London", going: 32, spots: 18, about: "Bring your car or just your camera." },
      { id: "j5", by: "sarah", title: "Family day on the river", img: "tower", date: day(12, 11), place: "Tower Bridge, London", going: 8, spots: 8, about: "Kids welcome. Boat, museum and a late lunch.", listingId: "wheel" },
    ],
    chats: [
      { id: "sat", name: "Saturday plans", members: ["Rahul", "Sarah", "Omar", "Aisha", "You"], img: "bowling", group: true, unread: 3, msgs: [
        { id: "s1", by: "Rahul", text: "Who's up for a Saturday bowling and dinner? 🎳", at: day(0, 9, 12) }, { id: "s2", by: "Sarah", text: "Count me in! Any ideas on time?", at: day(0, 9, 17) },
        { id: "s3", by: "Omar", text: "Bowling would be great!", at: day(0, 9, 18) }, { id: "s4", by: "Aisha", text: "I'm in! 🙌", at: day(0, 9, 19) },
        { id: "s5", by: "AskTaapi", text: "Noted! I'll set up a plan and we can split the bill once we've done the activity.", at: day(0, 9, 21), cards: ["bowling", "minigolf"] },
        { id: "s6", by: "Sarah", text: "Let's vote.", at: day(0, 9, 22), poll: { q: "What's the plan?", opts: [{ t: "Bowling + a bite", votes: 4 }, { t: "Indoor mini golf", votes: 0 }] } },
        { id: "s7", by: "AskTaapi", text: "Bowling is the plan, so what's next? Ready to book or split the payments?", at: day(0, 9, 24), cards: ["bowling"], split: true },
        { id: "s8", by: "Rahul", text: "Let's split the bill on TaapCraft. 👏", at: day(0, 9, 25) } ] },
      { id: "c1", name: "Family & Friends", members: ["Sarah", "James", "Emma", "Omar", "Giulia", "Priya", "You"], img: "friends", group: true, unread: 2, msgs: [
        { id: "m1", by: "Sarah", text: "We're all free Saturday. What can we do with the kids? 🤔", at: day(0, 8, 14) },
        { id: "m2", by: "James", text: "Good question! @AskTaapi can you plan something fun in London for adults and children this weekend?", at: day(0, 8, 16) },
        { id: "m3", by: "AskTaapi", text: "Of course! Here's a family-friendly day out with a mix of sights, hands-on fun and good food.", at: day(0, 8, 17), cards: ["wheel", "class", "giftbox"], plan: true },
        { id: "m4", by: "Emma", text: "Looks good. Can you include something the kids will love? 😊", at: day(0, 8, 20) } ] },
      { id: "c2", name: "The London Bakery", members: ["The London Bakery", "You"], img: "bakery", unread: 0, msgs: [{ id: "m5", by: "The London Bakery", text: "Hi Jack, thanks for following! Tell us if you need anything nut free.", at: day(-1, 12) }] },
      { id: "c3", name: "Omar Malik", members: ["Omar", "You"], img: "m1", unread: 1, msgs: [{ id: "m6", by: "Omar", text: "Padel on Saturday? We need one more.", at: day(-1, 19) }] },
    ],
    log: [
      { id: "car-ins", name: "Car Insurance", detail: "BMW 3 Series", icon: "shield-checkmark", tint: "#7c3aed", due: day(18), kind: "Renewal", cost: "£46 a month", from: "Found in your email", link: "motors/Car insurance", remind: true },
      { id: "mot", name: "MOT", detail: "BMW 3 Series", icon: "car", tint: "#db2777", due: day(21), kind: "Due in", cost: "About £45", from: "Added by you", link: "motors/MOT & service", remind: true },
      { id: "gas", name: "Gas Service", detail: "14 Queen's Gate", icon: "flame", tint: "#ea580c", due: day(61), kind: "Due in", cost: "About £95", from: "Added by you", link: "local/Plumbers", remind: true },
      { id: "home-ins", name: "Home Insurance", detail: "14 Queen's Gate", icon: "home", tint: "#16a34a", due: day(122), kind: "Renewal", cost: "£19 a month", from: "Found in your bank feed", link: "property/Home insurance", remind: false },
      { id: "mobile", name: "Mobile Contract", detail: "SIM only, 60 GB", icon: "phone-portrait", tint: "#2563eb", due: day(32), kind: "Ends", cost: "£14 a month", from: "Found in your bank feed", link: "utilities/Mobile & SIM", remind: true },
      { id: "broadband", name: "Broadband", detail: "Full fibre 150", icon: "wifi", tint: "#0d9488", due: day(118), kind: "Renewal", cost: "£38 a month", from: "Found in your bank feed", link: "utilities/Broadband", remind: true },
      { id: "subs", name: "Subscriptions", detail: "6 active", icon: "repeat", tint: "#db2777", due: day(9), kind: "Next", cost: "£61.94 a month", from: "Found in your bank feed", link: "subs", remind: false },
      { id: "energy", name: "Energy", detail: "Dual fuel, fixed", icon: "flash", tint: "#ca8a04", due: day(91), kind: "Renews", cost: "£124 a month", from: "Found in your email", link: "utilities/Energy", remind: true },
      { id: "stream", name: "TV & Streaming", detail: "3 services", icon: "film", tint: "#9333ea", due: day(15), kind: "Next", cost: "£33.97 a month", from: "Found in your bank feed", link: "subs", remind: false },
    ],
    cal: [
      { id: "k1", title: "Dinner with friends", kind: "Join Me", img: "friends", at: day(0, 19), tone: "mint" },
      { id: "k2", title: "Job interview", kind: "Jobs", img: "interview", at: day(2, 11, 30), tone: "lilac" },
      { id: "k3", title: "Football match", kind: "Experiences", img: "football", at: day(4, 15), tone: "mint" },
      { id: "k4", title: "Dentist", kind: "Phone calendar", img: "office", at: day(7, 9), tone: "lilac" },
      { id: "k5", title: "Dubai holiday", kind: "Travel", img: "dubai", at: "2027-04-12T09:00:00.000Z", tone: "lilac" },
    ],
    notes: [
      { id: "n1", title: "Out for delivery", body: "Your Nike trainers arrive today by 4 pm.", at: day(0, 8), icon: "cube", href: "/order/TC-10482", to: "customer" },
      { id: "n2", title: "Car insurance renews in 18 days", body: "Taapi can compare quotes for you.", at: day(0, 7), icon: "shield-checkmark", href: "/log/car-ins", to: "customer" },
      { id: "n3", title: "Omar invited you to padel", body: "2 spots left for Saturday.", at: day(-1, 19), icon: "people", href: "/plan/j2", to: "customer" },
    ],
    saved: ["sunnies"], following: ["giulia", "bakery"],
    regions: [{ name: "London", live: true, users: 10240, vendors: 412 }, { name: "Manchester", live: false, users: 1860, vendors: 94 }, { name: "Birmingham", live: false, users: 1215, vendors: 61 }, { name: "Leeds", live: false, users: 740, vendors: 38 }, { name: "Bristol", live: false, users: 690, vendors: 33 }, { name: "Glasgow", live: false, users: 552, vendors: 21 }],
    waitlist: [{ name: "Northern Quarter Café", region: "Manchester", kind: "Business", at: day(-1) }, { name: "Alice Morgan", region: "Leeds", kind: "User", at: day(-1) }, { name: "Harbour Bikes", region: "Bristol", kind: "Business", at: day(-2) }],
    suggestions: ["Dishoom, Shoreditch", "Padella, Borough"],
    fees: { ...seedFees }, weights: { Relevance: 35, Distance: 20, Rating: 20, Price: 15, Promotion: 10 }, nativeFirst: true,
    audit: [{ id: "au1", at: day(-1, 16), who: "Super Admin", what: "Changed Local Services fee from 10% to 12%" }, { id: "au2", at: day(-2, 11), who: "Operations", what: "Verified Cornerstone Builds" }, { id: "au3", at: day(-3, 9), who: "Moderator", what: "Removed a post reported as spam" }],
    crm: [
      { id: "TC-10468", partner: "Travel Compositor", customer: "Jack Anderson", what: "Dubai, 5 nights, 2 people", at: day(24), value: 1240, status: "Confirmed", notes: ["Booking reference issued by the partner."] },
      { id: "TC-10390", partner: "Travel Compositor", customer: "Priya Nair", what: "Barcelona, 3 nights, 2 people", at: day(31), value: 596, status: "Pending", notes: ["Waiting for hotel confirmation."] },
      { id: "TC-10377", partner: "AttractionTickets.com", customer: "Sarah Bennett", what: "Tower and river day pass, 4 people", at: day(6), value: 164, status: "Confirmed", notes: [] },
      { id: "TC-10351", partner: "Travel Compositor", customer: "Tom Hughes", what: "Paris long weekend, 2 people", at: day(-8), value: 528, status: "Cancelled", notes: ["Customer cancelled. Partner fee of £40 applied."] },
    ],
    recon: [{ id: "rc1", at: day(-1), source: "Ryft", ours: 4218.4, theirs: 4218.4, resolved: true }, { id: "rc2", at: day(-1), source: "Marketplacer", ours: 1964.97, theirs: 1889.98, resolved: false }, { id: "rc3", at: day(-1), source: "Travel Compositor", ours: 1836, theirs: 1836, resolved: true }, { id: "rc4", at: day(-2), source: "Ryft", ours: 3904.1, theirs: 3904.1, resolved: true }, { id: "rc5", at: day(-2), source: "AttractionTickets.com", ours: 328, theirs: 287, resolved: false }],
    bills: [{ id: "b1", title: "Dinner in Soho", total: 148, people: [{ name: "You", img: "jack", paid: true }, { name: "Sarah", img: "f2", paid: true }, { name: "James", img: "m4", paid: false }, { name: "Emma", img: "f4", paid: false }] }],
    connected: { bank: true, email: true, calendar: true, outlook: false }, prefs: { push: true, email: true, inapp: true, personal: true, privateProfile: false, deals: false },
    journal: [{ id: "jr1", at: day(-1, 21), mood: "😊", text: "Good day. Finished the pitch and cooked for friends." }],
    goals: [{ id: "g1", title: "Run a 10k in spring", steps: [{ t: "Run twice this week", done: true }, { t: "Book a local race", done: false }, { t: "Find new trainers", done: false }] }],
    askHistory: [{ id: "h1", title: "Find trainers under £100", at: day(-1) }, { id: "h2", title: "Compare my car insurance", at: day(-2) }, { id: "h3", title: "I need a plumber tomorrow", at: day(-5) }],
    payoutsDone: {}, aiBudget: { "AskTaapi chat": 60, "Mind & Manifestation": 15, "AI Stylists": 12, "Group chat": 10, "Spending insights": 8 }, hires: [],
    roles: [{ name: "Demo admin", email: "owner@taapcraft.example", role: "Super Admin" }, { name: "Olivia Grant", email: "olivia@taapcraft.example", role: "Operations" }, { name: "Ben Shah", email: "ben@taapcraft.example", role: "Finance" }, { name: "Chloe Reid", email: "chloe@taapcraft.example", role: "Moderator" }],
  };
}

// ---------- store ----------
const KEY = "taapcraft-demo";
const ls = (): Storage | null => { try { return typeof window !== "undefined" && typeof window.localStorage?.getItem === "function" ? window.localStorage : null; } catch { return null; } };
const load = (): State => { try { const raw = ls()?.getItem(KEY); if (raw) { const s = JSON.parse(raw); if (s.v === seed().v) return s; } } catch { /* corrupt demo data: start again */ } return seed(); };
let state: State = load();
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
if (ls()) window.addEventListener?.("storage", (e) => { if (e.key === KEY || e.key === null) { state = load(); emit(); } });

export const getState = () => state;
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const set = (p: Partial<State> | ((s: State) => Partial<State>)) => {
  state = { ...state, ...(typeof p === "function" ? p(state) : p) };
  try { ls()?.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked: this tab still works */ }
  emit();
};
export const reset = () => { state = seed(); try { ls()?.setItem(KEY, JSON.stringify(state)); } catch { /* as above */ } emit(); };

// ---------- helpers ----------
export const byId = (id: string) => state.listings.find((l) => l.id === id);
export const vert = (k: string) => verticals.find((v) => v.key === k);
const audit = (who: string, what: string) => ({ audit: [{ id: uid("au"), at: new Date().toISOString(), who, what }, ...state.audit] });
const note = (to: Note["to"], title: string, body: string, icon: string, href: string): Note => ({ id: uid("n"), title, body, at: new Date().toISOString(), icon, href, to });
const upd = <T extends { id: string }>(a: T[], id: string, p: Partial<T>) => a.map((x) => (x.id === id ? { ...x, ...p } : x));

// ---------- basket and checkout ----------
export const linePrice = (b: BasketLine) => b.priceOverride ?? byId(b.listingId)?.price ?? 0;
export function addToBasket(listingId: string, o: { qty?: number; option?: string; date?: string; priceOverride?: number } = {}) {
  const l = byId(listingId); if (!l) return;
  const option = o.option ?? l.options?.[0], key = [listingId, option, o.date, o.priceOverride].join("|");
  set((s) => {
    const had = s.basket.find((b) => b.key === key), cap = l.stock ?? 99;
    return { basket: had ? s.basket.map((b) => (b.key === key ? { ...b, qty: Math.min(cap, b.qty + (o.qty ?? 1)) } : b)) : [...s.basket, { key, listingId, qty: Math.min(cap, o.qty ?? 1), option, date: o.date, priceOverride: o.priceOverride }] };
  });
}
export const setQty = (key: string, qty: number) => set((s) => ({ basket: qty <= 0 ? s.basket.filter((b) => b.key !== key) : s.basket.map((b) => (b.key === key ? { ...b, qty: Math.min(qty, byId(b.listingId)?.stock ?? 99) } : b)) }));
export function totals(basket = state.basket) {
  const items = r2(basket.reduce((a, b) => a + linePrice(b) * b.qty, 0));
  // Native goods ship through ShipStation: one charge per seller. Brand and partner items have no extra delivery charge.
  const sellers = new Set(basket.map((b) => byId(b.listingId)).filter((l) => l && l.source === "native" && l.kind === "product" && !/collection only/i.test(l.delivery ?? "")).map((l) => l!.sellerId));
  const delivery = r2(sellers.size * 3.95);
  return { items, delivery, total: r2(items + delivery), count: basket.reduce((a, b) => a + b.qty, 0) };
}
export function checkout(payment: string, address: string): Order | undefined {
  const t = totals(), id = `TC-${Math.max(...state.orders.map((o) => +o.id.slice(3))) + 1}`;
  const lines = state.basket.filter((b) => byId(b.listingId));
  if (!lines.length) return;
  const items: OrderItem[] = lines.map((b, i) => {
    const l = byId(b.listingId)!, p = linePrice(b);
    // Native sellers accept first. Marketplacer and partner items confirm straight away.
    const it = item(`${id}-${i}`, { ...l, price: p }, b.qty, l.source === "native" ? "Placed" : "Confirmed", b.date, state.fees);
    return { ...it, option: b.option };
  });
  const order: Order = { id, customer: "Jack Anderson", customerImg: "jack", at: new Date().toISOString(), items, delivery: t.delivery, total: t.total, payment, address };
  set((s) => ({
    orders: [order, ...s.orders], basket: [],
    listings: s.listings.map((l) => { const q = lines.filter((b) => b.listingId === l.id).reduce((a, b) => a + b.qty, 0); return q ? { ...l, sales: (l.sales ?? 0) + q, stock: l.stock === undefined ? undefined : Math.max(0, l.stock - q) } : l; }),
    cal: [...s.cal, ...items.filter((i) => i.date).map((i) => ({ id: uid("k"), title: i.title, kind: vert(i.v)?.name ?? "Booking", img: i.img, at: i.date!, tone: "mint" as const }))],
    crm: [...items.filter((i) => i.source === "partner" && ["travel", "experiences"].includes(i.v)).map((i) => ({ id, partner: i.seller, customer: order.customer, what: `${i.title} x${i.qty}`, at: i.date ?? order.at, value: r2(i.price * i.qty), status: "Confirmed" as const, notes: ["Booked in the TaapCraft app."] })), ...s.crm],
    notes: [note("customer", "Order confirmed", `${id}: ${items.length} item${items.length > 1 ? "s" : ""}, ${gbp(t.total)}. Your payment is held safely.`, "checkmark-circle", `/order/${id}`), ...(items.some((i) => i.source === "native") ? [note("vendor", "New order", `${id} from ${order.customer}`, "cube", "/vendor/orders")] : []), ...s.notes],
  }));
  return order;
}
/** One payment for a set of items, without touching what is already in the basket. */
export function buyNow(lines: { id: string; qty: number; price?: number }[], payment: string): Order | undefined {
  const kept = state.basket;
  set({ basket: lines.filter((l) => byId(l.id)).map((l) => ({ key: `now-${l.id}`, listingId: l.id, qty: l.qty, option: byId(l.id)!.options?.[0], priceOverride: l.price })) });
  const o = checkout(payment, "E-tickets by email");
  set({ basket: kept });
  return o;
}
export function bookTrip(lines: { id: string; qty: number }[], payment: string, trip: Omit<Trip, "id" | "status">): Order | undefined {
  const o = buyNow(lines, payment);
  set((s) => ({ trips: o ? [{ ...trip, id: o.id, total: o.total, status: "Confirmed" }, ...s.trips] : s.trips }));
  return o;
}
export function submitEnquiry(listingId: string, title?: string, p?: number) {
  const l = byId(listingId); const base = l ?? { ...state.listings[0], id: listingId, title: title ?? "Enquiry", img: "signing", seller: "Partner", sellerId: "partner", source: "partner" as const, price: p ?? 0, options: undefined };
  const id = `TC-${Math.max(...state.orders.map((o) => +o.id.slice(3))) + 1}`;
  const it: OrderItem = { ...item(`${id}-0`, { ...base, title: title ?? base.title, price: p ?? base.price, kind: "enquiry" }, 1, "Enquiry sent"), fee: 0, feePct: 0, ...(l ? {} : { v: listingId.split("/")[0] }) };
  set((s) => ({ orders: [{ id, customer: "Jack Anderson", customerImg: "jack", at: new Date().toISOString(), items: [it], delivery: 0, total: 0, payment: "Nothing to pay", address: "" }, ...s.orders], notes: [note("customer", "Enquiry sent", `${it.title}: we'll tell you when they reply.`, "mail", `/order/${id}`), ...s.notes] }));
  return id;
}

// ---------- order lifecycle ----------
export const isShipped = (i: OrderItem) => i.kind === "product";
export const nextStatus = (i: OrderItem): Status | null =>
  i.status === "Placed" ? "Confirmed" : i.status === "Confirmed" ? (isShipped(i) ? "In progress" : "Completed") : i.status === "In progress" ? "Dispatched" : i.status === "Dispatched" ? "Completed" : null;
export const nextLabel = (i: OrderItem) => ({ Confirmed: "Accept", "In progress": "Start packing", Dispatched: "Create label & ship", Completed: isShipped(i) ? "Mark delivered" : "Mark complete" } as Record<string, string>)[nextStatus(i) ?? ""];
const patchItem = (orderId: string, itemId: string, p: Partial<OrderItem>) => ({ orders: state.orders.map((o) => (o.id === orderId ? { ...o, items: o.items.map((i) => (i.id === itemId ? { ...i, ...p } : i)) } : o)) });
const find = (o: string, i: string) => state.orders.find((x) => x.id === o)?.items.find((x) => x.id === i);
const tell = (o: string, title: string, body: string, icon = "cube") => (state.orders.find((x) => x.id === o)?.customer === "Jack Anderson" ? { notes: [note("customer", title, body, icon, `/order/${o}`), ...state.notes] } : {});

export function advance(orderId: string, itemId: string) {
  const i = find(orderId, itemId), to = i && nextStatus(i); if (!i || !to) return;
  set({ ...patchItem(orderId, itemId, { status: to, funds: to === "Completed" ? "Released" : i.funds, tracking: to === "Dispatched" ? `SS ${1000 + (Date.now() % 9000)} ${1000 + (Date.now() % 7919)} GB` : i.tracking }), ...tell(orderId, `${i.title}: ${to.toLowerCase()}`, to === "Dispatched" ? "It's on its way. Track it in My Life." : to === "Completed" ? "All done. Payment released to the seller." : `${i.seller} updated your order.`) });
}
/** Customer asks for money back. Not allowed once funds were released or refunded. */
export function requestRefund(orderId: string, itemId: string) {
  const i = find(orderId, itemId); if (!i || i.funds !== "Held" || i.status === "Refund requested") return;
  set({ ...patchItem(orderId, itemId, { status: "Refund requested", prev: i.status }), notes: [...(i.source === "native" ? [note("vendor", "Refund requested", `${orderId}: ${i.title}`, "return-down-back", "/vendor/orders")] : []), ...state.notes] });
}
export function cancelItem(orderId: string, itemId: string) {
  const i = find(orderId, itemId); if (!i || !["Placed", "Confirmed"].includes(i.status)) return;
  set({ ...patchItem(orderId, itemId, { status: "Cancelled", funds: "Refunded" }), ...tell(orderId, `${i.title}: cancelled`, `${gbp(i.price * i.qty)} is on its way back to your card.`) });
}
export function decideRefund(orderId: string, itemId: string, approve: boolean, who = "Seller") {
  const i = find(orderId, itemId); if (!i || i.status !== "Refund requested") return;
  set({ ...patchItem(orderId, itemId, approve ? { status: "Refunded", funds: "Refunded" } : { status: i.prev ?? "Confirmed" }), ...tell(orderId, approve ? "Refund approved" : "Refund declined", `${i.title}: ${approve ? `${gbp(i.price * i.qty)} is on its way back to your card` : "the seller will message you with the reason"}.`, "cash"), ...audit(who, `${approve ? "Approved" : "Declined"} refund for ${orderId}`) });
}

// ---------- money ----------
export type LedgerRow = OrderItem & { orderId: string; customer: string; at: string; gross: number; net: number };
export const ledger = (sellerId?: string): LedgerRow[] => state.orders.flatMap((o) => o.items.filter((i) => i.funds !== "None" && (!sellerId || i.sellerId === sellerId)).map((i) => ({ ...i, orderId: o.id, customer: o.customer, at: o.at, gross: r2(i.price * i.qty), net: r2(i.price * i.qty - i.fee) })));
export function money(sellerId?: string) {
  const rows = ledger(sellerId), sum = (f: Funds, k: "gross" | "net" | "fee") => r2(rows.filter((r) => r.funds === f).reduce((a, r) => a + r[k], 0));
  const paidOut = sellerId ? state.payoutsDone[sellerId] ?? 0 : Object.values(state.payoutsDone).reduce((a, b) => a + b, 0);
  return { gross: r2(sum("Held", "gross") + sum("Released", "gross")), held: sum("Held", "net"), heldGross: sum("Held", "gross"), released: sum("Released", "net"), fees: r2(sum("Released", "fee") + sum("Held", "fee")), refunded: sum("Refunded", "gross"), available: r2(sum("Released", "net") - paidOut), paidOut, orders: new Set(rows.map((r) => r.orderId)).size };
}
export const withdraw = (sellerId: string) => { const a = money(sellerId).available; if (a > 0) set((s) => ({ payoutsDone: { ...s.payoutsDone, [sellerId]: r2((s.payoutsDone[sellerId] ?? 0) + a) } })); };

// ---------- listings, quotes, vendors ----------
export function saveListing(l: Partial<Listing> & { title: string; price: number; v: string; cat: string }, sellerId: string) {
  const ven = state.vendors.find((x) => x.id === sellerId)!;
  if (l.id) return set((s) => ({ listings: upd(s.listings, l.id!, l) }));
  const full: Listing = { sub: "", img: "parcel", kind: "product", rating: 5, reviews: 0, desc: "", live: true, views: 0, sales: 0, loc: ven.area, delivery: "2-day delivery", ...l, id: uid("l"), sellerId, seller: ven.name, source: "native" };
  set((s) => ({ listings: [full, ...s.listings] }));
}
export const toggleLive = (id: string) => set((s) => ({ listings: upd(s.listings, id, { live: !byId(id)?.live }) }));
export const removeListing = (id: string) => set((s) => ({ listings: s.listings.filter((l) => l.id !== id), basket: s.basket.filter((b) => b.listingId !== id) }));
export function requestQuote(listingId: string, details: string) {
  const l = byId(listingId)!; const q: Quote = { id: uid("q"), listingId, title: l.title, sellerId: l.sellerId, customer: "Jack Anderson", customerImg: "jack", at: new Date().toISOString(), details, status: "New" };
  set((s) => ({ quotes: [q, ...s.quotes], notes: [note("vendor", "New quote request", `${q.customer}: ${l.title}`, "document-text", "/vendor/quotes"), ...s.notes] })); return q;
}
export const sendQuote = (id: string, p: number, n: string) => { const q = state.quotes.find((x) => x.id === id)!; set((s) => ({ quotes: upd(s.quotes, id, { status: "Sent", price: p, note: n }), notes: q.customer === "Jack Anderson" ? [note("customer", "Your quote is ready", `${q.title}: ${gbp(p)}`, "document-text", "/quotes"), ...s.notes] : s.notes })); };
export const answerQuote = (id: string, yes: boolean) => { const q = state.quotes.find((x) => x.id === id)!; if (yes) addToBasket(q.listingId, { priceOverride: q.price, option: "Quoted price" }); set((s) => ({ quotes: upd(s.quotes, id, { status: yes ? "Accepted" : "Declined" }) })); };
export const setVendor = (id: string, status: Vendor["status"]) => { const v = state.vendors.find((x) => x.id === id)!; set((s) => ({ vendors: upd(s.vendors, id, { status }), ...audit("Operations", `${status === "Verified" ? "Verified" : status === "Suspended" ? "Suspended" : "Rejected"} ${v.name}`) })); };
export function applyVendor(v: Pick<Vendor, "name" | "owner" | "email" | "category" | "area" | "type">) { const id = uid("v-"); set((s) => ({ vendors: [{ ...v, id, img: "shop", status: "Pending", joined: new Date().toISOString() }, ...s.vendors] })); return id; }
export const setUser = (id: string, status: User["status"]) => { const u = state.users.find((x) => x.id === id)!; set((s) => ({ users: upd(s.users, id, { status }), ...audit("Operations", `${status === "Active" ? "Restored" : "Suspended"} ${u.name}`) })); };

// ---------- social ----------
export const likePost = (id: string) => set((s) => ({ posts: s.posts.map((p) => (p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p)) }));
export const commentPost = (id: string, text: string) => set((s) => ({ posts: s.posts.map((p) => (p.id === id ? { ...p, comments: [...p.comments, { by: "Jack Anderson", text }] } : p)) }));
export const addPost = (p: Pick<Post, "img" | "text" | "tags"> & Partial<Post>) => set((s) => ({ posts: [{ id: uid("p"), by: "jack", at: new Date().toISOString(), likes: 0, comments: [], status: "Live", ...p }, ...s.posts] }));
export const keepPost = (id: string) => set((s) => ({ posts: s.posts.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)) }));
export const reportPost = (id: string) => set((s) => ({ posts: upd(s.posts, id, { status: "Reported", reason: "Reported by a user" }) }));
export const moderate = (id: string, ok: boolean) => set((s) => ({ posts: upd(s.posts, id, { status: ok ? "Live" : "Removed" }), ...audit("Moderator", `${ok ? "Kept" : "Removed"} a reported post`) }));
export const toggleIn = (k: "saved" | "following", id: string) => set((s) => ({ [k]: s[k].includes(id) ? s[k].filter((x) => x !== id) : [...s[k], id] }));
export function joinPlan(id: string) {
  const p = state.plans.find((x) => x.id === id)!; if (p.joined || p.spots < 1) return p.chatId;
  const chatId = p.chatId ?? uid("c");
  set((s) => ({ plans: upd(s.plans, id, { joined: true, going: p.going + 1, spots: p.spots - 1, chatId }), chats: [{ id: chatId, name: p.title, members: ["Organiser", "You"], img: p.img, group: true, unread: 0, msgs: [{ id: uid("m"), by: "AskTaapi", text: `Welcome to "${p.title}". Ask me for ideas, tickets or directions by typing @AskTaapi.`, at: new Date().toISOString() }] }, ...s.chats], cal: [...s.cal, { id: uid("k"), title: p.title, kind: "Join Me", img: p.img, at: p.date, tone: "mint" }] }));
  return chatId;
}
export const addPlan = (p: Pick<Plan, "title" | "img" | "date" | "place" | "about" | "spots"> & Partial<Plan>) => set((s) => ({ plans: [{ ...p, id: uid("j"), by: "jack", going: 1, joined: true }, ...s.plans], cal: [...s.cal, { id: uid("k"), title: p.title, kind: "Join Me", img: p.img, at: p.date, tone: "mint" }] }));
export const say = (chatId: string, by: string, text: string, x: Partial<Msg> = {}) => set((s) => ({ chats: s.chats.map((c) => (c.id === chatId ? { ...c, msgs: [...c.msgs, { id: uid("m"), by, text, at: new Date().toISOString(), ...x }] } : c)) }));
export function openChat(name: string, img: string) { const c = state.chats.find((x) => x.name === name); if (c) return c.id; const id = uid("c"); set((s) => ({ chats: [{ id, name, members: [name, "You"], img, unread: 0, msgs: [] }, ...s.chats] })); return id; }

// ---------- admin ----------
export const setFee = (k: string, pct: number) => set((s) => ({ fees: { ...s.fees, [k]: pct }, ...audit("Finance", `Changed ${vert(k)?.name} fee from ${s.fees[k]}% to ${pct}%`) }));
export const setRegion = (name: string, live: boolean) => set((s) => ({ regions: s.regions.map((r) => (r.name === name ? { ...r, live } : r)), ...audit("Operations", `${live ? "Opened" : "Closed"} ${name}`) }));
export const resolveRecon = (id: string) => set((s) => ({ recon: upd(s.recon, id, { resolved: true }), ...audit("Finance", "Resolved a reconciliation mismatch") }));
/** Deterministic ranking. Weights come from the admin console; no model is involved. */
export function rank(ls0: Listing[], s = state): Listing[] {
  const w = s.weights, max = Math.max(1, ...ls0.map((l) => l.price));
  const score = (l: Listing, i: number) => w.Relevance * (1 - i / Math.max(1, ls0.length)) + w.Distance * (l.loc ? 0.9 : 0.5) + w.Rating * ((l.rating - 4) / 1) + w.Price * (1 - l.price / max) + w.Promotion * (l.was ? 1 : 0) + (s.nativeFirst && l.source === "native" ? 40 : 0);
  return ls0.map((l, i) => ({ l, k: score(l, i) })).sort((a, b) => b.k - a.k).map((x) => x.l);
}
const suspended = (s: State) => new Set(s.vendors.filter((v) => v.status !== "Verified").map((v) => v.id));
/** Listings a customer may see: live, and not from a suspended or unverified seller. */
export const visible = (s = state) => { const bad = suspended(s); return s.listings.filter((l) => l.live && !bad.has(l.sellerId)); };
export function search(q: string, s = state) {
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  if (!words.length) return [];
  return rank(visible(s).map((l) => ({ l, hits: words.filter((w) => `${l.title} ${l.sub} ${l.cat} ${l.seller} ${vert(l.v)?.name}`.toLowerCase().includes(w.replace(/s$/, ""))).length })).filter((x) => x.hits).sort((a, b) => b.hits - a.hits).map((x) => x.l), s);
}
