// The 15 My Life Log areas, what feeds each one, and which records belong to it.
import type { LogItem, Order, State } from "@shared/core.ts";
export type Area = { t: string; icon: string; tint: string; from: string; note: string; href: string; cta: string; v?: string[]; log?: string[] };
export const areas: Area[] = [
  { t: "Banking", icon: "card", tint: "#2563eb", from: "Plaid", note: "Balances and payments, read only.", href: "/spending", cta: "Open my spending" },
  { t: "Shopping", icon: "bag-handle", tint: "#db2777", from: "Gmail", note: "Receipts and deliveries from your email.", href: "/life?tab=Purchases", cta: "See all purchases", v: ["shopping", "buysell", "beauty", "gaming", "fashion", "homegarden", "pets"] },
  { t: "Holidays", icon: "airplane", tint: "#0d9488", from: "Gmail", note: "Flights, hotels and check-in times.", href: "/trips", cta: "Open My Trips", v: ["travel"] },
  { t: "Bills", icon: "receipt", tint: "#ea580c", from: "Plaid", note: "Household bills and when they leave.", href: "/budgets", cta: "Open budgets", log: ["energy", "broadband", "mobile"] },
  { t: "Subscriptions", icon: "repeat", tint: "#7c3aed", from: "Plaid", note: "Everything that renews by itself.", href: "/subs", cta: "Manage subscriptions", log: ["subs", "stream"] },
  { t: "Insurance", icon: "shield-checkmark", tint: "#16a34a", from: "Gmail", note: "Policies and renewal dates.", href: "/quote/motors/Car insurance", cta: "Compare insurance", log: ["car-ins", "home-ins"] },
  { t: "Motors", icon: "car-sport", tint: "#2563eb", from: "Added by you", note: "MOT, tax, service and parking.", href: "/v/motors", cta: "Open Motors", v: ["motors", "parking"], log: ["mot", "car-ins"] },
  { t: "Restaurants", icon: "restaurant", tint: "#e11d48", from: "Nylas", note: "Table bookings found in your inbox.", href: "/food", cta: "Find a table" },
  { t: "Events", icon: "ticket", tint: "#9333ea", from: "Google Calendar", note: "Tickets and plans with friends.", href: "/v/experiences", cta: "Find something to do", v: ["experiences"] },
  { t: "Jobs", icon: "briefcase", tint: "#0d9488", from: "Microsoft Graph", note: "Applications and interviews.", href: "/v/jobs", cta: "Open Jobs", v: ["jobs"] },
  { t: "Warranties", icon: "ribbon", tint: "#ca8a04", from: "Gmail", note: "Cover on things you bought.", href: "/life?tab=Purchases", cta: "See purchases" },
  { t: "Refunds", icon: "return-down-back", tint: "#db2777", from: "TaapCraft", note: "Money on its way back to you.", href: "/life?tab=Purchases", cta: "See purchases" },
  { t: "Healthcare", icon: "medkit", tint: "#e11d48", from: "Google Calendar", note: "Appointments only. We never read medical records.", href: "/life?tab=Calendar", cta: "Open calendar" },
  { t: "Calendar", icon: "calendar", tint: "#2563eb", from: "Google Calendar", note: "Your day in one place.", href: "/life?tab=Calendar", cta: "Open calendar" },
  { t: "TaapCraft", icon: "sparkles", tint: "#7c3aed", from: "TaapCraft", note: "Everything you do in the app.", href: "/notifications", cta: "See updates", v: ["local", "taxis", "property", "legal", "business", "utilities", "fitness", "education"] },
];
export type Entry = { key: string; t: string; sub: string; at?: string; href: string; img?: string };
const found: Record<string, [string, string][]> = { Banking: [["Current account", "£2,341.80 available"], ["Credit card", "£412.60 to pay by the 28th"]], Restaurants: [["Dinner for two, Notting Hill", "Found in your inbox, Friday 19:30"]], Warranties: [["Headphones", "Covered until November 2028"], ["Washing machine", "Covered until March 2027"]], Healthcare: [["Dentist check-up", "Next week, 9:00"], ["Eye test", "Due in February"]] };
/** Real records from the demo first, then the sample ones an integration would find. */
export function entries(a: Area, s: State): Entry[] {
  const orders = s.orders.filter((o: Order) => o.customer === "Jack Anderson"), refund = (o: Order) => o.items.some((i) => i.funds === "Refunded");
  const own = a.t === "Refunds" ? orders.filter(refund) : a.v ? orders.filter((o) => o.items.some((i) => a.v!.includes(i.v))) : [];
  return [...own.map((o) => ({ key: o.id, t: o.items[0].title, sub: `Order ${o.id}`, at: o.at, href: `/order/${o.id}`, img: o.items[0].img })),
    ...(a.t === "Holidays" ? s.trips.map((t) => ({ key: t.id, t: t.title, sub: t.dates, href: `/trips?id=${t.id}`, img: t.img })) : []),
    ...s.log.filter((l: LogItem) => a.log?.includes(l.id)).map((l) => ({ key: l.id, t: l.name, sub: `${l.detail}, ${l.cost}`, at: l.due, href: `/log/${l.id}` })),
    ...(a.t === "Calendar" ? s.cal.map((c) => ({ key: c.id, t: c.title, sub: c.kind, at: c.at, href: "/life?tab=Calendar", img: c.img })) : []),
    ...(found[a.t] ?? []).map(([t, sub]) => ({ key: t, t, sub, href: a.href }))];
}
