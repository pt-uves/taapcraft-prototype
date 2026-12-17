export type Game = { n: string; type: string; img: string; online: string; solo?: boolean; live?: boolean; max: string };
export const games: Game[] = [
  { n: "Turbo Racers Online", type: "Racing", img: "porsche", online: "12.4K online", max: "Up to 8" }, { n: "8 Ball Showdown", type: "Sports", img: "bowling", online: "6.8K playing", live: true, max: "2 players" },
  { n: "Five-a-side", type: "Sports", img: "football", online: "3.1K online", max: "Up to 10" }, { n: "Arena Strike", type: "Action", img: "esports", online: "9.7K online", max: "Up to 12" },
  { n: "Castle Siege", type: "Strategy", img: "orlando", online: "2.2K online", max: "Up to 6" }, { n: "Quiz Night", type: "Party Games", img: "party", online: "5.5K online", max: "Up to 20" }, { n: "Word Duel", type: "Puzzle", img: "journal", online: "1.9K online", max: "2 players" },
  { n: "Word Quest", type: "Puzzle", img: "books", online: "Play any time", solo: true, max: "Solo" }, { n: "Brain Puzzles", type: "Puzzle", img: "lego", online: "Play any time", solo: true, max: "Solo" }, { n: "Space Runner", type: "Action", img: "vr", online: "Play any time", solo: true, max: "Solo" }, { n: "Night Drive", type: "Racing", img: "ferrari", online: "Play any time", solo: true, max: "Solo" },
];
