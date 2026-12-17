// Scripted AskTaapi. Answers come from rules over the demo data, so the demo cannot fail on a model call.
import { addToBasket, byId, dueIn, fmtDay, getState, price, search, visible, rank, day } from "./core.ts";

export type Action = { label: string; say?: string; href?: string; add?: string[]; primary?: boolean };
export type Reply = { text: string; intents?: { icon: string; name: string; sub: string }[]; steps?: string[]; cards?: string[]; plan?: { title: string; budget: number; lines: { id: string; qty: number; option?: string; date?: string }[] }; actions?: Action[] };

const nextSat = () => { const d = new Date().getDay(); return (6 - d + 7) % 7 || 7; };
export const weekend = () => { const n = nextSat(); return { title: "Your London weekend", budget: 500, lines: [
  { id: "hotel-london", qty: 1, option: "River view double", date: day(n, 15) }, { id: "wheel", qty: 2, option: "18:30", date: day(n, 18, 30) },
  { id: "class", qty: 2, option: "10:00", date: day(n + 1, 10) }, { id: "giftbox", qty: 1, option: "Nut free" } ] }; };
export const planTotal = (p: NonNullable<Reply["plan"]>) => p.lines.reduce((a, l) => a + (byId(l.id)?.price ?? 0) * l.qty, 0);
export const addPlanToBasket = (p: NonNullable<Reply["plan"]>) => p.lines.forEach((l) => addToBasket(l.id, l));

export const starters = ["Plan a London weekend for two under £500, with a gift for my wife", "Find trainers under £100", "Where is my order?", "I need a plumber tomorrow", "Compare my car insurance", "Where did my money go this month?"];

const cap = (t: string) => { const m = t.match(/(?:under|below|less than|max|budget|around)\D{0,4}£?\s?([\d,]+)\s?(k)?/i); return m ? +m[1].replace(/,/g, "") * (m[2] ? 1000 : 1) : undefined; };

export function reply(raw: string): Reply {
  const t = raw.toLowerCase(), s = getState(), max = cap(t);
  const has = (re: RegExp) => re.test(t);
  const cheap = (ls: ReturnType<typeof visible>) => rank(ls.filter((l) => !max || l.price <= max)).slice(0, 4).map((l) => l.id);

  if (has(/suicid|kill myself|self.?harm|end my life/)) return { text: "I'm really glad you told me. I'm an assistant, not a crisis service, and you deserve a person right now. In the UK you can call Samaritans free on 116 123 at any time, or 999 if you are in danger." };
  if (has(/(morning|afternoon|no preference).*(check.?in|arriv)|^(morning|afternoon|no preference)$/)) return { text: "Perfect. I searched across our partners and local businesses and put this together. Nothing is booked until you confirm.", steps: ["Searching hotels", "Checking attraction tickets", "Finding local classes", "Choosing a gift"], plan: weekend() };
  if (has(/weekend|trip|day out|plan /) && !has(/dubai|paris|barcelona|maldives/)) return {
    text: "Got it! I can sort that in one go. When would you like to arrive on Saturday?", intents: [{ icon: "bed", name: "Hotel", sub: "1 night, 2 guests" }, { icon: "ticket", name: "Something to do", sub: "2 tickets" }, { icon: "color-palette", name: "Shared class", sub: "For 2 people" }, { icon: "gift", name: "Gift", sub: "Delivered before Saturday" }],
    actions: [{ label: "Morning", say: "Morning" }, { label: "Afternoon", say: "Afternoon" }, { label: "No preference", say: "No preference" }] };
  if (has(/where.*order|track|delivery|parcel|my order/)) {
    const o = s.orders.find((x) => x.customer === "Jack Anderson" && x.items.some((i) => !["Completed", "Refunded", "Cancelled", "Enquiry sent"].includes(i.status)));
    if (!o) return { text: "You have nothing on the way right now.", actions: [{ label: "See purchases", href: "/life?tab=Purchases" }] };
    return { text: `${o.id}: ${o.items.map((i) => `${i.title} is ${i.status.toLowerCase()}${i.tracking ? ` (tracking ${i.tracking})` : ""}`).join("; ")}.`, actions: [{ label: "Track this order", href: `/order/${o.id}`, primary: true }] };
  }
  if (has(/money|spend|spent|budget this/)) return { text: "You've spent £2,450 this month, 8% less than last month. Home and bills is the biggest part at £950. You also have 6 subscriptions costing £61.94 a month.", actions: [{ label: "See my spending", href: "/spending", primary: true }, { label: "Review subscriptions", href: "/subs" }] };
  if (has(/subscription|netflix|spotify/)) return { text: "You have 6 subscriptions. Two haven't been used in the last month and would save you £17.98 a month.", actions: [{ label: "Review subscriptions", href: "/subs", primary: true }] };
  if (has(/insurance|renew/)) { const c = s.log.find((l) => l.id === "car-ins"); return { text: `Your ${c?.name.toLowerCase()} for the ${c?.detail} renews in ${c ? dueIn(c.due) : "a few weeks"} at ${c?.cost}. Want me to compare quotes?`, actions: [{ label: "Compare car insurance", href: "/quote/motors/Car insurance", primary: true }, { label: "Open Life Log", href: "/life?tab=My Life Log" }] }; }
  if (has(/\bmot\b|service my car|garage/)) return { text: `Your MOT is due in ${dueIn(s.log.find((l) => l.id === "mot")?.due ?? day(21))}. These garages are closest to you.`, cards: cheap(visible(s).filter((l) => l.cat === "MOT & service")) };
  if (has(/broadband|wifi|energy|bill|sim\b/)) return { text: "You could save about £24 a month on broadband. I can compare deals for your address.", actions: [{ label: "Compare broadband", href: "/quote/utilities/Broadband", primary: true }, { label: "Compare energy", href: "/quote/utilities/Energy" }] };
  if (has(/trainer|shoe|sneaker|nike/)) return { text: `Here are the best matches${max ? ` under ${price(max)}` : ""}, from UK brands and people near you.`, cards: cheap(visible(s).filter((l) => l.cat === "Trainers")) };
  if (has(/plumb|leak|boiler|sink/)) return { text: "These verified plumbers are free soon. Your payment is held until the job is done.", cards: cheap(visible(s).filter((l) => l.cat === "Plumbers")) };
  if (has(/electric(ian|s)|fuse|socket/)) return { text: "I found a verified electrician near you.", cards: cheap(visible(s).filter((l) => l.cat === "Electricians")) };
  if (has(/clean/)) return { text: "Here's who can clean this week.", cards: cheap(visible(s).filter((l) => l.cat === "Cleaners")) };
  if (has(/suv|\bcar\b|bmw|vehicle/)) return { text: `I found these cars${max ? ` under ${price(max)}` : ""}. Enquiring is free.`, cards: cheap(visible(s).filter((l) => l.cat === "Buy a car")), actions: [{ label: "See all cars", href: "/list/motors?cat=Buy a car" }] };
  if (has(/flat|house|rent|bedroom|property/)) return { text: "These homes match what you told me.", cards: cheap(visible(s).filter((l) => l.v === "property" && (has(/rent|month/) ? l.unit === "month" : true))), actions: [{ label: "See all homes", href: "/list/property" }] };
  if (has(/job|role|work\b|career/)) return { text: "Three roles stand out for you this week.", cards: cheap(visible(s).filter((l) => l.v === "jobs")).slice(0, 3) };
  if (has(/taxi|cab|ride/)) return { text: "I can compare rides for you. Where are you going?", actions: [{ label: "Book a taxi", href: "/v/taxis", primary: true }] };
  if (has(/deal|save|cheap|offer/)) return { text: "Today's best price drops, checked against last month's prices.", cards: rank(visible(s).filter((l) => l.was)).slice(0, 4).map((l) => l.id) };
  if (has(/surprise/)) { const pool = ["class", "concert", "padel", "football", "wheel"]; const id = pool[new Date().getSeconds() % pool.length]; return { text: `How about this? "${byId(id)?.title}" suits your weekend, and you're free on ${fmtDay(day(nextSat()))}.`, cards: [id], actions: [{ label: "Another idea", say: "Surprise me" }] }; }
  if (has(/gift|present|birthday/)) return { text: `A few ideas${max ? ` under ${price(max)}` : ""} that arrive in time.`, cards: ["giftbox", "perfume", "plant", "sunnies"].filter((i) => !max || (byId(i)?.price ?? 0) <= max) };
  if (has(/kid|child|family|dinner/)) return { text: "I've refined the plan with a boat trip, museum stop and an early dinner spot.", cards: ["wheel", "class"], actions: [{ label: "See family days out", href: "/list/experiences?cat=Family" }] };
  if (has(/outfit|style|wear|dress/)) return { text: "Let's find your look. I can style an outfit from brands in the app.", cards: ["dress", "sunnies", "watch"], actions: [{ label: "Open AI Stylists", href: "/stylist", primary: true }] };
  if (has(/holiday|dubai|paris|barcelona|maldives|flight|hotel/)) { const m = search(raw).filter((l) => l.v === "travel").slice(0, 4); return { text: "Here's what our travel partner has for those places.", cards: (m.length ? m : visible(s).filter((l) => l.v === "travel").slice(0, 4)).map((l) => l.id), actions: [{ label: "Open Travel", href: "/v/travel" }] }; }
  if (has(/^(hi|hello|hey)\b/)) return { text: "Hi Jack! Tell me what you need and I'll find it, compare it and line it up for you.", actions: starters.slice(1, 4).map((x) => ({ label: x, say: x })) };

  if (has(/\bfun\b|things? to do|something to do|day out|days out|\bkids\b|activit/)) return { text: "Here are three good ones near you, with places left this weekend.", cards: ["wheel", "padel", "class"] };

  const found = search(raw).filter((l) => !max || l.price <= max).slice(0, 4);
  if (found.length) return { text: `I found ${found.length} match${found.length > 1 ? "es" : ""} across TaapCraft.`, cards: found.map((l) => l.id) };
  return { text: "I couldn't find that on TaapCraft yet. Try telling me what you need, where, and your budget.", actions: starters.slice(0, 3).map((x) => ({ label: x, say: x })) };
}
