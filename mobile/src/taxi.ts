import type { Listing } from "@shared/data.ts";
/** Added on first booking so a ride can sit in the same basket as everything else. */
export const seedTaxi: Listing = { id: "taxi", v: "taxis", cat: "Ride", title: "Taxi ride", sub: "Booked through our taxi partner", img: "taxi", price: 15, sellerId: "partner", seller: "Taxi partner", source: "partner", kind: "booking", rating: 4.8, reviews: 980, desc: "", live: true };
