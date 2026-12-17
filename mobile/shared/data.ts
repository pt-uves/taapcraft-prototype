// Demo data shared by the mobile app and the vendor/admin web app. Everything here is mock.
import { catalogue } from "./catalogue.ts";
import { segments, suppliers } from "./brands.ts";
export type Source = "native" | "marketplacer" | "partner";
export type Kind = "product" | "service" | "booking" | "enquiry";
export type Listing = {
  id: string; v: string; cat: string; title: string; sub: string; img: string; price: number; was?: number; unit?: string;
  sellerId: string; seller: string; source: Source; kind: Kind; rating: number; reviews: number; desc: string;
  options?: string[]; stock?: number; quote?: boolean; live: boolean; loc?: string; views?: number; sales?: number; delivery?: string; badge?: string; tags?: string[];
};
export type Section = { name: string; icon: string; mode: "list" | "quote" };
export type Vertical = {
  key: string; name: string; img: string; icon: string; tint: string; title: string; sub: string; hero: string;
  supply: "native" | "marketplacer" | "partner" | "mixed" | "soon"; partners: string; sections: Section[];
};

const L = (s: string): Section[] => s.split("|").map((x) => { const [name, icon, q] = x.split(":"); return { name, icon, mode: q ? "quote" : "list" }; });

// Icon names are Ionicons. Section names follow the screens the client shared in meeting 3.
export const verticals: Vertical[] = [
  { key: "food", name: "Food", img: "food", icon: "restaurant-outline", tint: "#0d9488", title: "Food", sub: "Coming soon to TaapCraft", hero: "dinner", supply: "soon", partners: "Vendor sign-up only", sections: [] },
  { key: "travel", name: "Travel", img: "plane", icon: "airplane-outline", tint: "#7c3aed", title: "Where to next?", sub: "Stays, flights, tours and tickets in one basket", hero: "maldives", supply: "partner", partners: "Travel Compositor, AttractionTickets.com", sections: L("Hotels:bed-outline|Flights:airplane-outline|Packages:briefcase-outline|Transfers:car-outline|Closed tours:map-outline|City breaks:business-outline|Villas:home-outline|Attraction tickets:ticket-outline|Cruises:boat-outline|Sports & events:trophy-outline|Disney:sparkles-outline") },
  { key: "experiences", name: "Experiences", img: "concert2", icon: "ticket-outline", tint: "#9333ea", title: "Make a memory", sub: "Sport, shows, days out and more", hero: "party", supply: "partner", partners: "2 to 3 partners, to be confirmed", sections: L("Football:football-outline|Concerts:musical-notes-outline|Theatre:film-outline|Attractions:ticket-outline|Comedy:happy-outline|Padel & tennis:tennisball-outline|Fitness:barbell-outline|Spa days:flower-outline|Classes:color-palette-outline|Family:people-outline|Tours:walk-outline|Festivals:bonfire-outline|Dining:wine-outline|Nightlife:moon-outline|Gifts:gift-outline") },
  { key: "jobs", name: "Jobs", img: "desk", icon: "briefcase-outline", tint: "#2563eb", title: "Find your next role", sub: "Live roles from our job partners", hero: "team", supply: "partner", partners: "2 job partners, to be confirmed", sections: L("Full time:briefcase-outline|Part time:time-outline|Remote:laptop-outline|Temporary:calendar-outline|Apprenticeships:school-outline|Hospitality:restaurant-outline|Retail:bag-outline|Office & admin:business-outline|Driving & logistics:bus-outline") },
  { key: "taxis", name: "Taxis", img: "taxi", icon: "car-outline", tint: "#0d9488", title: "Where are you going?", sub: "Compare and book a ride", hero: "taxi", supply: "partner", partners: "1 taxi partner, to be confirmed", sections: [] },
  { key: "motors", name: "Motors", img: "car4", icon: "car-sport-outline", tint: "#0891b2", title: "Everything for your car", sub: "Buy, sell, insure, service and park", hero: "bmw", supply: "partner", partners: "9 partners, names to be confirmed", sections: L("Buy a car:car-sport-outline|Sell my car:cash-outline:q|MOT & service:construct-outline|Vehicle hire:key-outline|Car insurance:shield-checkmark-outline:q|Car finance:card-outline:q|Breakdown:warning-outline:q|EV charging:flash-outline|Number plates:id-card-outline|Supercar & exec hire:car-sport-outline|Tyres:disc-outline|Car parts:cog-outline|Leasing:key-outline:q") },
  { key: "property", name: "Property", img: "house1", icon: "home-outline", tint: "#0d9488", title: "Find your place", sub: "Buy, rent, share and move", hero: "house2", supply: "partner", partners: "9 partners, names to be confirmed", sections: L("Buy:home-outline|Rent:key-outline|Spare rooms:bed-outline|Mortgages:card-outline:q|Conveyancing:document-text-outline:q|Removals:cube-outline:q|Home insurance:shield-checkmark-outline:q|Storage:archive-outline:q|Surveys:clipboard-outline:q|Valuation:trending-up-outline:q") },
  { key: "local", name: "Local Services", img: "electrician", icon: "construct-outline", tint: "#0d9488", title: "Trusted local people", sub: "Book or get a quote from verified businesses", hero: "electrician", supply: "native", partners: "TaapCraft native", sections: L("Electricians:flash-outline|Plumbers:water-outline|Cleaners:sparkles-outline|Car care:car-outline|Beauty & hair:cut-outline|Events & catering:restaurant-outline|Builders:hammer-outline|Home repairs:home-outline|Painting & decorating:brush-outline|Garden & landscaping:leaf-outline") },
  { key: "buysell", name: "Buy & Sell", img: "parcel", icon: "cube-outline", tint: "#9333ea", title: "Buy & Sell", sub: "Great finds from people and shops near you", hero: "shop", supply: "native", partners: "TaapCraft native", sections: L("Trainers:footsteps-outline|Tech:phone-portrait-outline|Home:bed-outline|Gifts:gift-outline|Fashion:shirt-outline|Bags:bag-handle-outline|Collectibles:diamond-outline") },
  { key: "shopping", name: "Shopping", img: "shopping", icon: "bag-handle-outline", tint: "#db2777", title: "Shopping", sub: "18 departments of UK brands, one basket", hero: "shopping", supply: "marketplacer", partners: "Marketplacer", sections: segments.map((x) => ({ name: x.name, icon: `${x.icon}-outline`, mode: "list" })) },
  { key: "fashion", name: "Fashion", img: "stylist", icon: "shirt-outline", tint: "#db2777", title: "Fashion", sub: "Discover, shop and style with TaapCraft", hero: "stylist", supply: "marketplacer", partners: "Marketplacer (same feed)", sections: L("Women:woman-outline|Men:man-outline|Kids:happy-outline|Trainers:footsteps-outline|Shoes:footsteps-outline|Accessories:watch-outline|Maternity:heart-outline") },
  { key: "beauty", name: "Beauty & Skincare", img: "facial", icon: "flower-outline", tint: "#db2777", title: "Beauty & Hair", sub: "Salons, treatments, grooming and more.", hero: "makeup", supply: "mixed", partners: "TaapCraft native salons, Marketplacer products", sections: L("Hair salons:cut-outline|Beauty treatments:flower-outline|Nails:color-fill-outline|Brows & lashes:eye-outline|Aesthetics:medkit-outline|Massage & spa:leaf-outline|Men's grooming:man-outline|Offers & packages:gift-outline|Skincare:water-outline|Make-up:color-palette-outline|Fragrance:rose-outline|Hair:cut-outline") },
  { key: "legal", name: "Legal Services", img: "legal", icon: "scale-outline", tint: "#7c3aed", title: "Legal help, made simple", sub: "Fixed prices from verified firms", hero: "signing", supply: "native", partners: "TaapCraft native", sections: L("Wills:document-text-outline|Property law:home-outline|Family:people-outline|Employment:briefcase-outline") },
  { key: "gaming", name: "Gaming", img: "controller2", icon: "game-controller-outline", tint: "#4f46e5", title: "Play without downloads", sub: "Solo or multiplayer, straight from the app", hero: "esports", supply: "mixed", partners: "Cloud gaming partner (to be confirmed), Marketplacer", sections: L("Games:disc-outline|Consoles:game-controller-outline|Accessories:headset-outline|Top-ups & gift cards:card-outline|Subscriptions:repeat-outline|In-game items:cube-outline") },
  { key: "utilities", name: "Utilities", img: "energy", icon: "wifi-outline", tint: "#0891b2", title: "Cut your bills", sub: "Compare and switch in minutes", hero: "solar", supply: "partner", partners: "4 partners, names to be confirmed", sections: L("Energy:flash-outline:q|Broadband:wifi-outline:q|Mobile & SIM:phone-portrait-outline:q|Insurance:shield-checkmark-outline:q") },
  { key: "business", name: "Business Services", img: "offices", icon: "business-outline", tint: "#2563eb", title: "Run your business", sub: "Local firms and national partners", hero: "office", supply: "mixed", partners: "TaapCraft native plus 8 partners", sections: L("Local firms:people-outline|Business energy:flash-outline:q|Business insurance:shield-checkmark-outline:q|Card payments:card-outline:q|Accounting & tax:calculator-outline:q|Business mobile:phone-portrait-outline:q|Company formation:document-text-outline|Marketing & design:brush-outline|Driving & logistics:bus-outline:q|Business broadband:wifi-outline:q|Business finance:cash-outline:q|Fleet & vehicles:car-outline:q|Workspace:business-outline") },
  { key: "parking", name: "Parking", img: "parking", icon: "location-outline", tint: "#2563eb", title: "Parking", sub: "Find, book and pay for parking.", hero: "parking", supply: "partner", partners: "1 parking partner, to be confirmed", sections: L("Car parks:car-outline|Airport:airplane-outline|Station:train-outline|Event:trophy-outline|EV:flash-outline") },
  { key: "pets", name: "Pets", img: "dog3", icon: "paw-outline", tint: "#16a34a", title: "Pets", sub: "Everything for your pets, all in one place.", hero: "puppy", supply: "mixed", partners: "TaapCraft native services, Marketplacer products", sections: L("Pet food:nutrition-outline|Vets:medkit-outline|Grooming:cut-outline|Pet insurance:shield-checkmark-outline:q|Dog walking:walk-outline|Pet sitting:home-outline|Training:school-outline|Pet supplies:cart-outline") },
  { key: "homegarden", name: "Home & Garden", img: "livingroom", icon: "home-outline", tint: "#7c3aed", title: "Home & Garden", sub: "Furniture, decor, gardening and more.", hero: "livingroom", supply: "marketplacer", partners: "Marketplacer (same feed)", sections: L("Furniture:bed-outline|Home decor:bulb-outline|Kitchen:restaurant-outline|Appliances:cube-outline|Bedding:bed-outline|Garden:leaf-outline|Storage:file-tray-stacked-outline|DIY & tools:hammer-outline") },
  { key: "fitness", name: "Health & Fitness", img: "pilates", icon: "fitness-outline", tint: "#e11d48", title: "Health & Fitness", sub: "Gyms, training, wellbeing and more.", hero: "gym", supply: "partner", partners: "1 fitness partner, to be confirmed", sections: L("Gyms:barbell-outline|Personal training:person-outline|Fitness classes:people-outline|Yoga & pilates:body-outline|Nutrition:nutrition-outline|Sports clubs:football-outline|Running & cycling:bicycle-outline|Wellness & recovery:flower-outline") },
  { key: "education", name: "Education", img: "books2", icon: "school-outline", tint: "#7c3aed", title: "Education", sub: "Courses, qualifications and tutoring.", hero: "tutor", supply: "partner", partners: "Course partners named by the client", sections: L("Courses:school-outline|Qualifications:document-text-outline|Skills & training:laptop-outline|For businesses:briefcase-outline|Learning resources:bulb-outline|Tutoring:people-outline|Language learning:globe-outline|Career development:ribbon-outline") },
];

let n = 0;
type X = Partial<Listing>;
const mk = (v: string, cat: string, title: string, sub: string, img: string, price: number, sellerId: string, seller: string, source: Source, kind: Kind, x: X = {}): Listing => {
  n++;
  return { id: x.id ?? `l${n}`, v, cat, title, sub, img, price, sellerId, seller, source, kind, live: true,
    rating: 4.5 + ((n * 7) % 5) / 10, reviews: 24 + ((n * 37) % 480), views: 80 + ((n * 53) % 900), sales: 3 + ((n * 11) % 60),
    desc: `${title}. ${sub}. Sold by ${seller} and protected by TaapCraft: your payment is held until it is delivered or confirmed.`, ...x };
};
const mp = (v: string, cat: string, t: string, brand: string, img: string, p: number, x: X = {}) => mk(v, cat, t, brand, img, p, "marketplacer", brand, "marketplacer", "product", { stock: 40, delivery: "Free delivery, 2 to 3 days", ...x });
const pt = (v: string, cat: string, t: string, sub: string, img: string, p: number, partner: string, kind: Kind, x: X = {}) => mk(v, cat, t, sub, img, p, "partner", partner, "partner", kind, x);
const LB = ["v-bakery", "The London Bakery"] as const, JK = ["v-jack", "Jack's Shop"] as const;
const vendorNames: Record<string, string> = { "v-mplumb": "Manchester Plumbing", "v-spotless": "Spotless Cleaning", "v-nwbuild": "Northwest Builders", "v-lounge": "The Hair Lounge", "v-glow": "Glow Beauty Clinic", "v-paws": "Happy Paws Grooming", "v-vet": "City Vet Clinic", "v-kick": "KickZoneUK", "v-cafe": "The Local Café", "v-retro": "Retro Finds", "v-giulia": "Giulia's Wardrobe", "v-bakery": "The London Bakery" };
const sizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"], cloth = ["XS", "S", "M", "L", "XL"];

export const listings: Listing[] = [
  // Travel
  pt("travel", "Hotels", "South Bank Riverside Hotel", "Southwark, London", "room", 218, "Travel Compositor", "booking", { id: "hotel-london", unit: "night", loc: "Southwark", rating: 4.7, options: ["Classic double", "River view double", "Family room"] }),
  pt("travel", "Hotels", "Garden Square Hotel", "Kensington, London", "room2", 176, "Travel Compositor", "booking", { unit: "night", loc: "Kensington", options: ["Double", "Twin"] }),
  pt("travel", "Hotels", "Palm Court Resort", "Dubai Marina", "hotel2", 142, "Travel Compositor", "booking", { unit: "night", options: ["Deluxe king", "Club suite"] }),
  pt("travel", "Flights", "London to Barcelona", "Return, hand luggage included", "plane", 118, "Travel Compositor", "booking", { unit: "person", options: ["Morning", "Evening"] }),
  pt("travel", "Flights", "London to Dubai", "Return, 30 kg bag included", "dubai", 412, "Travel Compositor", "booking", { unit: "person", options: ["Economy", "Premium economy"] }),
  pt("travel", "Packages", "Dubai, 5 nights", "Flight, 4-star hotel and transfers", "dubai", 620, "Travel Compositor", "booking", { id: "dubai-pkg", unit: "person", was: 710, options: ["Room only", "Half board"] }),
  pt("travel", "Packages", "Maldives, 7 nights", "Overwater villa, all inclusive", "maldives", 1890, "Travel Compositor", "booking", { unit: "person", was: 2150, options: ["All inclusive"] }),
  pt("travel", "City breaks", "Paris long weekend", "Eurostar and 2 nights near the Seine", "paris", 264, "Travel Compositor", "booking", { unit: "person", options: ["Fri to Sun", "Sat to Mon"] }),
  pt("travel", "City breaks", "Barcelona, 3 nights", "Flight and Gothic Quarter hotel", "barcelona", 298, "Travel Compositor", "booking", { unit: "person", options: ["Thu to Sun", "Fri to Mon"] }),
  pt("travel", "Closed tours", "Italian coast by rail", "8 days, small group, guide included", "amalfi", 1245, "Travel Compositor", "booking", { unit: "person", options: ["April", "May", "June"] }),
  pt("travel", "Transfers", "Airport transfer", "Private car, up to 4 people", "car1", 58, "Travel Compositor", "booking", { id: "transfer", unit: "trip", options: ["Heathrow", "Gatwick", "Stansted"] }),
  pt("travel", "Villas", "Villa Azul", "Sleeps 8, private pool", "house1", 310, "Travel Compositor", "booking", { unit: "night", options: ["Whole villa"] }),
  pt("travel", "Attraction tickets", "Riverside wheel: fast track", "London South Bank, 30 minutes", "towerdusk", 32, "AttractionTickets.com", "booking", { id: "wheel", unit: "person", options: ["11:00", "13:30", "16:00", "18:30"] }),
  pt("travel", "Attraction tickets", "Tower and river day pass", "Entry plus hop-on boat", "tower", 41, "AttractionTickets.com", "booking", { unit: "person", options: ["Any time"] }),
  // Experiences
  pt("experiences", "Football", "London derby: home stand", "Saturday, 3:00 pm kick-off", "football", 60, "Experiences partner", "booking", { id: "football", unit: "person", options: ["Lower tier", "Upper tier"] }),
  pt("experiences", "Concerts", "Arena Live: Winter Tour", "The main arena, doors 7:00 pm", "concert", 74, "Experiences partner", "booking", { id: "concert", unit: "person", options: ["Standing", "Seated"] }),
  pt("experiences", "Concerts", "Late night electronic", "Printworks district, 18+", "concert2", 28, "Experiences partner", "booking", { unit: "person", options: ["General"] }),
  pt("experiences", "Theatre", "West End evening", "Stalls and circle seats", "theatre", 49, "Experiences partner", "booking", { unit: "person", options: ["Stalls", "Circle"] }),
  pt("experiences", "Attractions", "Riverside wheel: champagne", "South Bank, 45 minutes", "towerdusk", 52, "AttractionTickets.com", "booking", { unit: "person", options: ["16:00", "18:30"] }),
  pt("experiences", "Comedy", "Friday stand-up night", "Four acts in Soho", "singing", 18, "Experiences partner", "booking", { unit: "person", options: ["7:30 pm", "9:45 pm"] }),
  pt("experiences", "Padel & tennis", "Court hire, 60 minutes", "Canary Wharf, rackets included", "tennis", 36, "Experiences partner", "booking", { id: "padel", unit: "court", options: ["10:00", "12:00", "17:00"] }),
  pt("experiences", "Fitness", "Strength class", "Shoreditch, all levels", "gym", 15, "Experiences partner", "booking", { unit: "person", options: ["07:00", "12:30", "18:30"] }),
  pt("experiences", "Spa days", "Thermal spa half day", "Pools, sauna and tea", "spa", 79, "Experiences partner", "booking", { unit: "person", options: ["Morning", "Afternoon"] }),
  mk("experiences", "Classes", "Sourdough baking class", "2 hours, take your loaf home", "bread", 45, ...LB, "native", "service", { id: "class", unit: "person", loc: "Notting Hill", options: ["10:00", "14:00"], rating: 4.9, reviews: 214 }),
  pt("experiences", "Family", "Family day on the river", "Boat, museum and lunch spot", "london3", 64, "AttractionTickets.com", "booking", { unit: "family", options: ["Saturday", "Sunday"] }),
  pt("experiences", "Tours", "Hidden London walk", "2.5 hours with a local guide", "street", 22, "Experiences partner", "booking", { unit: "person", options: ["11:00", "15:00"] }),
  pt("experiences", "Festivals", "Summer weekend pass", "Three days, camping optional", "party", 189, "Experiences partner", "booking", { unit: "person", options: ["Weekend", "Weekend + camping"] }),
  pt("experiences", "Dining", "Chef's table for two", "Seven courses, Mayfair", "dinner", 140, "Experiences partner", "booking", { unit: "couple", options: ["6:30 pm", "8:30 pm"] }),
  pt("experiences", "Gifts", "Experience gift card", "Choose from 200 days out", "gift", 50, "Experiences partner", "product", { options: ["£50", "£100"] }),
  // Jobs (price is salary, in thousands)
  pt("jobs", "Full time", "Product Designer", "Fintech, Shoreditch", "office", 58, "Jobs partner", "enquiry", { id: "job1", unit: "k a year" }),
  pt("jobs", "Full time", "Site Manager", "Construction, Stratford", "builder", 52, "Jobs partner", "enquiry", { unit: "k a year" }),
  pt("jobs", "Part time", "Barista", "Coffee shop, Hackney", "coffee", 24, "Jobs partner", "enquiry", { unit: "k pro rata" }),
  pt("jobs", "Remote", "Front-end Developer", "Retail tech, UK remote", "code", 65, "Jobs partner", "enquiry", { unit: "k a year" }),
  pt("jobs", "Temporary", "Events Assistant", "Arena, Greenwich", "party", 26, "Jobs partner", "enquiry", { unit: "k pro rata" }),
  // Motors
  pt("motors", "Buy a car", "BMW 5 Series M Sport", "2023, 18,400 miles, petrol", "bmw", 41950, "Motors partner", "enquiry", { id: "suv1", loc: "Wembley" }),
  pt("motors", "Buy a car", "Family SUV, 7 seats", "2022, 24,100 miles, hybrid", "car3", 28750, "Motors partner", "enquiry", { id: "suv2", loc: "Croydon" }),
  pt("motors", "Buy a car", "Panoramic Saloon", "2021, 31,000 miles, electric", "car1", 46500, "Motors partner", "enquiry", { loc: "Chelsea" }),
  pt("motors", "Buy a car", "Sports Coupé", "2020, 22,600 miles, petrol", "car4", 29995, "Motors partner", "enquiry", { loc: "Enfield" }),
  pt("motors", "MOT & service", "MOT test", "Approved garage, 0.8 miles", "garage", 45, "Motors partner", "booking", { id: "mot", options: ["Tomorrow 9:00", "Tomorrow 14:00", "Friday 10:30"] }),
  pt("motors", "MOT & service", "Full service + MOT", "Parts and labour included", "garage", 189, "Motors partner", "booking", { options: ["Thursday", "Friday"] }),
  pt("motors", "Vehicle hire", "Compact car hire", "Unlimited mileage, King's Cross", "car2", 34, "Motors partner", "booking", { id: "hire", unit: "day", options: ["1 day", "Weekend", "Week"] }),
  pt("motors", "EV charging", "Rapid charge, 150 kW", "8 bays free, Westfield", "solar", 18, "Motors partner", "booking", { unit: "session", options: ["Now", "In 1 hour"] }),
  pt("parking", "Car parks", "Secure parking, South Bank", "CCTV, 0.2 miles from the river", "parking", 24, "Motors partner", "booking", { id: "parking", unit: "day", options: ["Saturday", "Sunday"] }),
  // Property
  pt("property", "Buy", "Four-bed detached", "Richmond, garden and garage", "house3", 845000, "Property partner", "enquiry", { id: "prop1" }),
  pt("property", "Buy", "Modern two-bed flat", "Canary Wharf, 9th floor", "flat2", 515000, "Property partner", "enquiry", {}),
  pt("property", "Buy", "Contemporary villa", "Hampstead, pool", "house2", 2350000, "Property partner", "enquiry", {}),
  pt("property", "Rent", "One-bed apartment", "Islington, furnished", "flat1", 1850, "Property partner", "enquiry", { unit: "month" }),
  pt("property", "Rent", "Two-bed flat", "Clapham, near the tube", "flat3", 2350, "Property partner", "enquiry", { id: "flat", unit: "month" }),
  pt("property", "Spare rooms", "Double room in shared house", "Brixton, bills included", "flat3", 780, "Spare room partner", "enquiry", { unit: "month" }),
  // Local services (native)
  mk("local", "Electricians", "Electrician call-out", "First hour, parts extra", "electrician", 85, "v-spark", "Bright Spark Electrical", "native", "service", { id: "electrician", loc: "Camden", options: ["Today", "Tomorrow", "Saturday"], rating: 4.9 }),
  mk("local", "Plumbers", "Leak repair", "Same-day visits across London", "plumber", 70, "v-flow", "FlowRight Plumbing", "native", "service", { id: "plumber", loc: "Hackney", options: ["Today 16:00", "Tomorrow 9:00", "Tomorrow 13:00"], rating: 4.8 }),
  mk("local", "Plumbers", "Boiler service", "Gas Safe registered engineer", "plumber", 95, "v-flow", "FlowRight Plumbing", "native", "service", { id: "boiler", loc: "Hackney", options: ["Thursday", "Friday"] }),
  mk("local", "Cleaners", "Two-hour home clean", "Supplies included", "cleaning", 44, "v-clean", "Fresh Nest Cleaning", "native", "service", { id: "clean", loc: "Islington", options: ["Tomorrow 10:00", "Tomorrow 14:00", "Saturday 9:00"], rating: 4.8 }),
  mk("local", "Car care", "Car valet service", "Inside and out at your door", "valet", 30, ...JK, "native", "service", { id: "valet", loc: "Battersea", options: ["Saturday 10:00", "Saturday 13:00", "Sunday 11:00"], views: 96, sales: 14 }),
  mk("local", "Beauty & hair", "Cut and finish", "Senior stylist", "hair", 48, "v-hair", "Studio Nine Hair", "native", "service", { loc: "Soho", options: ["Wed 12:00", "Thu 17:30"] }),
  mk("local", "Events & catering", "Event catering", "Pastry tables for 20 to 200 guests", "bakery", 250, ...LB, "native", "service", { id: "catering", quote: true, loc: "Notting Hill", rating: 4.9 }),
  mk("local", "Builders", "Kitchen refit", "Design, supply and fit", "kitchen", 4500, "v-build", "Cornerstone Builds", "native", "service", { quote: true, loc: "Ealing" }),
  // Buy & Sell (native)
  mk("buysell", "Gifts", "Bakery gift box", "Sweets and treats, gift wrapped", "gift", 35, ...LB, "native", "product", { id: "giftbox", stock: 18, options: ["Classic", "Nut free"], rating: 4.9, reviews: 326, delivery: "Next-day delivery" }),
  mk("buysell", "Gifts", "Celebration cake", "Serves 12, made to order", "cake", 38, ...LB, "native", "product", { stock: 6, options: ["Chocolate", "Vanilla"], delivery: "Collection or local delivery" }),
  mk("buysell", "Gifts", "Pastry box", "Six artisan pastries", "croissant", 12, ...LB, "native", "product", { id: "pastrybox", stock: 30, was: 15, delivery: "Next-day delivery" }),
  mk("buysell", "Trainers", "Nike Trainer", "Worn once, boxed", "shoe4", 79.99, ...JK, "native", "product", { id: "jacktrainer", stock: 3, options: sizes, views: 245, sales: 18, delivery: "2-day delivery" }),
  mk("buysell", "Tech", "Smart Watch", "GPS, black strap", "swatch", 129, ...JK, "native", "product", { stock: 2, views: 312, sales: 27, delivery: "2-day delivery" }),
  mk("buysell", "Tech", "Instant camera", "Retro body, tested", "camera", 65, "v-retro", "Retro Finds", "native", "product", { stock: 1, delivery: "2-day delivery" }),
  mk("buysell", "Home", "Desk lamp", "Matt black, adjustable", "lamp", 28, "v-retro", "Retro Finds", "native", "product", { stock: 4, delivery: "2-day delivery" }),
  mk("buysell", "Home", "Three-seat sofa", "Green velvet, collection only", "sofa", 340, "v-retro", "Retro Finds", "native", "product", { stock: 1, delivery: "Collection only" }),
  mk("buysell", "Bags", "Red leather handbag", "Pre-owned, excellent", "handbag", 120, "v-giulia", "Giulia's Wardrobe", "native", "product", { stock: 1, delivery: "2-day delivery" }),
  mk("buysell", "Fashion", "Bomber jacket", "Size M, rust", "jacket", 46, "v-giulia", "Giulia's Wardrobe", "native", "product", { stock: 1, delivery: "2-day delivery" }),
  // Shopping (Marketplacer)
  mp("fashion", "Trainers", "Air Runner trainers", "Nike", "shoe4", 89.99, { id: "nike", options: sizes, was: 110 }),
  mp("fashion", "Trainers", "Free Run, red", "Nike", "nike", 74.99, { id: "nike2", options: sizes, was: 99.99 }),
  mp("fashion", "Trainers", "Pastel court trainers", "Nike", "shoe3", 94.99, { options: sizes }),
  mp("fashion", "Trainers", "Trail high-tops", "Nike", "shoe2", 119.99, { options: sizes }),
  mp("fashion", "Women", "Red maxi dress", "Atelier Row", "dress", 68, { id: "dress", options: cloth, was: 85 }),
  mp("fashion", "Women", "Capsule rail edit", "Atelier Row", "stylist", 145, { options: cloth }),
  mp("fashion", "Men", "Suede bomber", "Northline", "jacket", 110, { id: "bomber", options: cloth }),
  mp("fashion", "Men", "Heavy cotton tee", "Northline", "tshirt", 22, { id: "tee", options: cloth }),
  mp("fashion", "Accessories", "Classic sunglasses", "Ray-Ban", "sunglasses", 124, { id: "sunnies" }),
  mp("fashion", "Accessories", "Minimal watch", "Nordhavn", "watch", 139, { id: "watch" }),
  mp("fashion", "Accessories", "Structured handbag", "Atelier Row", "handbag", 189, { options: ["Red", "Black"] }),
  mp("homegarden", "Furniture", "Velvet sofa", "Rowan Home", "sofa", 799, { id: "sofa", was: 949, delivery: "Delivered in 2 weeks" }),
  mp("homegarden", "Home decor", "Arc desk lamp", "Rowan Home", "lamp", 49, { id: "lamp" }),
  mp("homegarden", "Garden", "Potted succulent", "Rowan Home", "plant", 18, { id: "plant" }),
  mp("pets", "Pet supplies", "Dog walking set", "Good Boy", "dog", 32, { options: ["Small", "Medium", "Large"] }),
  mp("shopping", "Technology & Electronics", "Wireless headphones", "Beatline", "headphones", 149, { id: "headphones", was: 199 }),
  mp("shopping", "Technology & Electronics", "Wireless earbuds", "Apple", "airpods", 199, { id: "earbuds" }),
  mp("shopping", "Technology & Electronics", "Slim laptop, 14 inch", "Corewave", "laptop", 849, { options: ["256 GB", "512 GB"] }),
  // Beauty
  mp("beauty", "Skincare", "Daily renewal cream", "Pure Form", "serum", 28, { id: "cream" }),
  mp("beauty", "Skincare", "Gentle cleanser", "Curology", "skincare", 19, { id: "cleanser" }),
  mp("beauty", "Skincare", "Home spa set", "Pure Form", "spa", 36, {}),
  mp("beauty", "Make-up", "Everyday make-up edit", "Blush & Co", "makeup", 54, { id: "makeup", was: 68 }),
  mp("beauty", "Fragrance", "Eau de parfum, 100 ml", "Chanel", "perfume", 118, { id: "perfume" }),
  mp("beauty", "Hair", "Salon repair kit", "Studio Nine", "hair", 42, {}),
  // Legal (native)
  mk("legal", "Wills", "Simple will", "Drafted and checked by a solicitor", "signing", 149, "v-legal", "Harper & Stone Solicitors", "native", "service", { id: "will", options: ["Video call", "In person"], rating: 4.9 }),
  mk("legal", "Wills", "Mirror wills for couples", "Two matching wills", "signing", 229, "v-legal", "Harper & Stone Solicitors", "native", "service", { options: ["Video call", "In person"] }),
  mk("legal", "Property law", "Tenancy agreement review", "Written advice in 48 hours", "flat1", 120, "v-legal", "Harper & Stone Solicitors", "native", "service", { options: ["Standard", "Express"] }),
  mk("legal", "Employment", "Contract advice call", "45 minutes with a specialist", "interview", 95, "v-legal", "Harper & Stone Solicitors", "native", "service", { options: ["Tomorrow", "This week"] }),
  mk("legal", "Family", "Family law consultation", "Confidential first meeting", "legal", 110, "v-legal", "Harper & Stone Solicitors", "native", "service", { options: ["Video call", "In person"] }),
  // Gaming
  mp("gaming", "Accessories", "Wireless controller", "Pulse", "controller2", 54.99, { id: "pad", options: ["Aqua", "Violet"] }),
  mp("gaming", "Accessories", "Gaming headset", "Beatline", "headphones", 79, {}),
  // Business services
  mk("business", "Local firms", "Office deep clean", "Evening and weekend slots", "office", 180, "v-clean", "Fresh Nest Cleaning", "native", "service", { options: ["Evening", "Weekend"] }),
  mk("business", "Local firms", "Office electrics check", "Certificate included", "electrician", 210, "v-spark", "Bright Spark Electrical", "native", "service", { options: ["This week", "Next week"] }),
  pt("business", "Workspace", "Hot desk day pass", "Liverpool Street", "desk", 29, "Business partner", "booking", { unit: "day", options: ["Mon", "Tue", "Wed", "Thu", "Fri"] }),
  ...catalogue.map(([v, cat, title, sub, img, p, by, x]) => {
    const kind = by.slice(0, 2), who = by.slice(2);
    if (kind === "P ") return pt(v, cat, title, sub, img, p, who, "booking", x);
    if (kind === "E ") return pt(v, cat, title, sub, img, p, who, "enquiry", x);
    if (kind === "S " || kind === "N ") return mk(v, cat, title, sub, img, p, who, vendorNames[who], "native", kind === "S " ? "service" : "product", kind === "S " ? x : { delivery: "2-day delivery", ...x });
    return mk(v, cat, title, sub, img, p, "marketplacer", by, "marketplacer", "product", { stock: 40, delivery: "Free delivery, 2 to 3 days", ...x });
  }),
];

export const taxiOptions = [
  { name: "Standard", sub: "1 to 4 people", seats: "1–4", mins: 2, price: 12, top: 16 }, { name: "XL", sub: "1 to 6 people", seats: "1–6", mins: 3, price: 18, top: 24 },
  { name: "Executive", sub: "1 to 4 people", seats: "1–4", mins: 4, price: 28, top: 40 }, { name: "Airport", sub: "1 to 4 people", seats: "1–4", mins: 5, price: 40, top: 55 },
];

export const quoteOffers = (section: string) => {
  const base = /energy/i.test(section) ? 118 : /broadband/i.test(section) ? 26 : /sim|mobile/i.test(section) ? 11 : /sell my car|valuation/i.test(section) ? 18450 : /mortgage/i.test(section) ? 1240 : /conveyancing/i.test(section) ? 890 : /removal/i.test(section) ? 420 : 34;
  const unit = base > 10000 ? "estimate" : base >= 400 && base < 1000 ? "fixed price" : "a month";
  return [{ name: "Best price", tag: "Lowest price", k: 1 }, { name: "Best rated", tag: "4.8 from 2,100 reviews", k: 1.09 }, { name: "Best cover", tag: "Most features", k: 1.22 }]
    .map((o, i) => ({ partner: (suppliers.find(([re]) => re.test(section))?.[1] ?? ["Partner A", "Partner B", "Partner C"])[i], label: o.name, tag: o.tag, price: Math.round(base * o.k * (base < 200 ? 100 : 1)) / (base < 200 ? 100 : 1), unit }));
};

export const people = {
  jack: { id: "jack", name: "Jack Anderson", handle: "jackanderson", img: "jack", bio: "Travel lover • Content creator • Living life to the fullest.", type: "creator", posts: 86, followers: "2,480", following: "586" },
  giulia: { id: "giulia", name: "Giulia Rossi", handle: "giulia.rossi", img: "f1", bio: "London life | Travel | Food | Pilates. Finding the best places, products and people.", type: "consumer", posts: 342, followers: "12.4K", following: "580" },
  bakery: { id: "bakery", name: "The London Bakery", handle: "thelondonbakery", img: "bakery", bio: "Artisan bakery and café. Fresh bakes, events and catering. Good food brings people together.", type: "business", posts: 1256, followers: "24.8K", following: "620" },
  marco: { id: "marco", name: "Marco Bianchi", handle: "marcobianchi", img: "m3", bio: "Travel | Cars | Fitness | Tech. Discover new places. Based in London. Work with me.", type: "influencer", posts: 892, followers: "125K", following: "960" },
  omar: { id: "omar", name: "Omar Malik", handle: "omar.m", img: "m1", bio: "Padel, coffee and weekends outdoors.", type: "consumer", posts: 58, followers: "840", following: "412" },
  sarah: { id: "sarah", name: "Sarah Bennett", handle: "sarahb", img: "f2", bio: "Mum of two. Always planning the next day out.", type: "consumer", posts: 120, followers: "1,120", following: "365" },
  james: { id: "james", name: "James Cole", handle: "jamescole", img: "m4", bio: "Music, film and good sandwiches.", type: "consumer", posts: 44, followers: "530", following: "298" },
  zara: { id: "zara", name: "Zara Khan", handle: "zarakhan", img: "f7", bio: "Sunsets, city breaks and street food. London.", type: "consumer", posts: 214, followers: "18.2K", following: "402" },
  faisal: { id: "faisal", name: "Faisal Eats", handle: "faisaleats", img: "man2", bio: "Food | Travel | Local. Discovering the best food, experiences and hidden gems.", type: "consumer", posts: 420, followers: "9,640", following: "310" },
  jmyers: { id: "jmyers", name: "James Myers", handle: "jamesmyers", img: "m2", bio: "Food | Travel | Fitness | Lifestyle. Exploring new places, great food, and a healthier lifestyle.", type: "influencer", posts: 1104, followers: "1.2M", following: "640" },
  cafe: { id: "cafe", name: "The Local Café", handle: "thelocalcafe", img: "cafe", bio: "Café | Brunch | Coffee | Desserts. Fresh food, great coffee and a warm welcome.", type: "business", posts: 640, followers: "2.6K", following: "180" },
  nikeuk: { id: "nikeuk", name: "Nike", handle: "nikeuk", img: "shoe5", bio: "Sport | Fitness | Lifestyle. Official Nike UK. Innovation, performance and style for everyone.", type: "corporate", posts: 2400, followers: "1.8M", following: "312" },
  aspinal: { id: "aspinal", name: "Aspinal of London", handle: "aspinaloflondon", img: "bag3", bio: "Luxury leather goods. London.", type: "corporate", posts: 980, followers: "640K", following: "120" },
  sophie: { id: "sophie", name: "Sophie Carter", handle: "sophiecarter", img: "f8", bio: "Food explorer. London.", type: "consumer", posts: 188, followers: "5,210", following: "377" },
  morgan: { id: "morgan", name: "Morgan Riley", handle: "morganriley", img: "f6", bio: "Renovating one room at a time.", type: "influencer", posts: 302, followers: "88K", following: "290" },
  emma: { id: "emma", name: "Emma Clarke", handle: "emmaclarke", img: "f4", bio: "Founder at The London Bakery.", type: "consumer", posts: 71, followers: "2,010", following: "410" },
} as const;
export type PersonId = keyof typeof people;
export const shopOf: Partial<Record<PersonId, string>> = { jack: "v-jack", bakery: "v-bakery", giulia: "v-giulia", cafe: "v-cafe" };
