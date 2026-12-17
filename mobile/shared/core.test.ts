import { safeHref } from "./href.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { listings, verticals } from "./data.ts";
import * as c from "./core.ts";
import { reply, weekend, planTotal, addPlanToBasket, starters } from "./ask.ts";
import { existsSync } from "node:fs";

test("demo story: plan, pay, ship, release", () => {
  c.reset();
  const p = weekend(); assert.ok(planTotal(p) <= p.budget);
  addPlanToBasket(p);
  assert.deepEqual(c.totals(), { items: 407, delivery: 3.95, total: 410.95, count: 6 });
  const before = c.byId("giftbox")!.stock!;
  const o = c.checkout("Visa", "Home")!;
  assert.equal(c.getState().basket.length, 0);
  assert.equal(c.byId("giftbox")!.stock, before - 1);
  const gift = o.items.find((i) => i.listingId === "giftbox")!;
  assert.equal(gift.status, "Placed"); assert.equal(gift.funds, "Held"); assert.equal(gift.fee, 2.8);
  for (const s of ["Confirmed", "In progress", "Dispatched", "Completed"]) { c.advance(o.id, gift.id); assert.equal(c.getState().orders[0].items.find((i) => i.id === gift.id)!.status, s); }
  assert.equal(c.getState().orders[0].items.find((i) => i.id === gift.id)!.funds, "Released");
  c.requestRefund(o.id, gift.id); assert.equal(c.getState().orders[0].items.find((i) => i.id === gift.id)!.status, "Completed", "no refund after release");
});
test("refund moves money out of held", () => {
  c.reset(); const h = c.money().heldGross; c.decideRefund("TC-10433", "a8", true);
  assert.equal(c.money().heldGross, c.r2(h - 30)); c.decideRefund("TC-10433", "a8", true); assert.equal(c.money().heldGross, c.r2(h - 30));
});
test("withdraw empties the available balance once", () => { c.reset(); assert.ok(c.money("v-bakery").available > 0); c.withdraw("v-bakery"); assert.equal(c.money("v-bakery").available, 0); });
test("stock caps quantity; suspended sellers disappear", () => {
  c.reset(); c.addToBasket("jacktrainer", { qty: 99 }); assert.equal(c.totals().count, 3);
  c.setVendor("v-jack", "Suspended"); assert.ok(!c.visible().some((l) => l.sellerId === "v-jack"));
});
test("accepted quote uses the quoted price", () => { c.reset(); const q = c.requestQuote("catering", "x"); c.sendQuote(q.id, 300, ""); c.answerQuote(q.id, true); assert.equal(c.totals().total, 300); });
test("data is consistent", () => {
  assert.equal(new Set(verticals.map((v) => v.key)).size, verticals.length); assert.equal(new Set(listings.map((l) => l.id)).size, listings.length);
  const img = (n: string) => assert.ok(existsSync(new URL(`../assets/img/${n}.jpg`, import.meta.url)), n);
  listings.forEach((l) => img(l.img)); verticals.forEach((v) => { img(v.img); img(v.hero); });
  const s = c.seed(); [...s.vendors, ...s.users, ...s.posts, ...s.plans, ...s.chats, ...s.cal].forEach((x) => img(x.img));
  for (const v of verticals) for (const sec of v.sections) if (sec.mode === "list") assert.ok(listings.some((l) => l.v === v.key && l.cat === sec.name) , `${v.key}/${sec.name}`);
});
test("every starter gets a useful answer with valid cards", () => { c.reset(); for (const q of [...starters, "Morning", "Find me a deal", "Surprise me", "family SUV under £30,000", "xyzzy"]) { const r = reply(q); assert.ok(r.text); r.cards?.forEach((id) => assert.ok(c.byId(id), id)); } assert.ok(reply("Find trainers under £100").cards!.every((i) => c.byId(i)!.price <= 100)); });

test("something fun means activities, not shopping", () => {
  const r = reply("find us something fun for Saturday");
  assert.ok(r.cards!.length && r.cards!.every((id) => ["experiences", "travel"].includes(c.byId(id)!.v)));
});

test("links keep &, % and = inside values", () => {
  const q = (h: string) => new URL(safeHref(h), "http://x").searchParams;
  assert.equal(q("/list/local?cat=Events & catering").get("cat"), "Events & catering");
  assert.equal(q("/chat-ai?q=10% off a+b=c").get("q"), "10% off a+b=c");
  assert.equal(q("/chat-ai?q=Cut%20%26%20colour").get("q"), "Cut & colour");
  assert.deepEqual([...q("/taxi-book?name=Saver&price=12&to=Soho")], [["name", "Saver"], ["price", "12"], ["to", "Soho"]]);
  assert.equal(safeHref("/quote/motors/Car insurance"), "/quote/motors/Car%20insurance");
});

test("booking a trip leaves the basket alone and reaches the travel partner list", () => {
  c.reset(); c.addToBasket("nike"); const crm = c.getState().crm.length;
  const o = c.bookTrip([{ id: "rome-flight", qty: 2 }, { id: "rome-hotel", qty: 1 }, { id: "colosseum", qty: 2 }], "TaapCraft Card", { title: "Rome Getaway", place: "Rome", img: "rome", dates: "12–19 Jun 2027", people: 2, total: 0, items: [], days: [] })!;
  assert.equal(o.total, 1380); assert.equal(c.getState().basket.length, 1); assert.equal(c.getState().trips[0].id, o.id); assert.equal(c.getState().crm.length, crm + 3);
});
test("every native seller has a vendor account", () => { const ids = new Set(c.seed().vendors.map((v) => v.id)); listings.filter((l) => l.source === "native").forEach((l) => assert.ok(ids.has(l.sellerId), l.sellerId)); });
