// Retail brands from the client's brand slide (meeting 3). Names only: logos need each brand's permission.
export type Segment = { name: string; icon: string; tint: string; img: string; brands: string[]; more?: string };
const S = (name: string, icon: string, tint: string, img: string, brands: string, more?: string): Segment => ({ name, icon, tint, img, brands: brands.split(", "), more });
/** `more` is the marketplace that carries the wider range for that segment. */
export const segments: Segment[] = [
  S("Technology & Electronics", "hardware-chip", "#2563eb", "laptop", "Currys, Razer, Wex Photo Video, Sony, LG, Lenovo, HP, Bose, Sonos, Laptops Direct"),
  S("Department Stores", "business", "#7c3aed", "shopping", "Selfridges, Fenwick"),
  S("Fashion & Clothing", "shirt", "#db2777", "retail", "Charles Tyrwhitt, Harvey Nichols, Liberty, Skechers, Vans, Crew Clothing", "fashion"),
  S("Groceries & Supermarkets", "basket", "#16a34a", "smoothie", "Tesco, Ocado"),
  S("Home, Garden & Appliances", "bed", "#ea580c", "livingroom", "Shark, Sage Appliances, Thompson & Morgan, B&Q, AO, Wickes, Homebase, Dreams, Hotpoint", "homegarden"),
  S("Beauty, Hair & Fragrance", "rose", "#db2777", "perfume", "The Body Shop, Boots, Superdrug, Charlotte Tilbury, MAC, Clinique, The Fragrance Shop", "beauty"),
  S("Gifts & Personalisation", "gift", "#e11d48", "flowers", "Thorntons, Serenata Flowers, Not On The High Street, Bloom & Wild, Virgin Experience Days, Funky Pigeon, Hampers.com"),
  S("Baby, Kids & Toys", "balloon", "#f59e0b", "toys", "Smyths Toys, Lego, Hamleys, Boots, The Early Learning Centre"),
  S("Jewellery & Watches", "diamond", "#0891b2", "ring", "Goldsmiths, Rox, First Class Watches, Jura Watches, Sekonda"),
  S("Books & Stationery", "book", "#7c3aed", "books", "WHSmith, Bookshop.org, The Works, Ryman, Kobo"),
  S("Art & Creative Supplies", "color-palette", "#ea580c", "art", "Artfinder"),
  S("Gaming & Consoles", "game-controller", "#4f46e5", "ps5", "PlayStation Direct, My Nintendo Store, Green Man Gaming, CDKeys, Fanatical", "gaming"),
  S("Pets & Pet Supplies", "paw", "#16a34a", "dog3", "YuMOVE, Forthglade, PetLab Co.", "pets"),
  S("Music & Instruments", "musical-notes", "#9333ea", "guitar", "Gear4music, Cambridge Audio, Donner Music"),
  S("Crafts & Collectibles", "cut", "#be185d", "journal", "Hobbycraft, The Royal Mint, Minerva Crafts"),
  S("Fitness & Gym", "barbell", "#dc2626", "gym", "Decathlon, Under Armour, Reebok, Bulk, JTX Fitness", "fitness"),
  S("Sports & Outdoors", "trail-sign", "#15803d", "hike", "Cotswold Outdoor, Snow and Rock, Regatta, Ellis Brigham, Craghoppers"),
  S("Lifestyle, Activities & Wellness", "bicycle", "#0d9488", "bikes", "Halfords, Evans Cycles, Sigma Sports, Cyclestore, Stewart Golf, Holland & Barrett, Simply Supplements"),
];
export const allBrands = [...new Set(segments.flatMap((s) => s.brands))];
/** Suppliers named on the client's Money and Business Services screens. */
export const suppliers: [RegExp, string[]][] = [
  [/business energy/i, ["British Gas", "E.ON", "SSE"]], [/business insurance/i, ["AXA", "HSBC", "Zurich"]], [/business mobile/i, ["O2", "Vodafone", "Three"]], [/accounting/i, ["TaxAssist", "Xero", "QuickBooks"]],
  [/energy/i, ["Octopus Energy", "British Gas", "E.ON"]], [/broadband/i, ["Sky", "BT", "Virgin Media"]], [/mobile|sim/i, ["O2", "Vodafone", "EE"]], [/sell my car/i, ["carwow", "Partner B", "Partner C"]],
  [/insurance/i, ["Aviva", "Direct Line", "Admiral"]],
];
