export const spend = {
  "This week": { total: 486, delta: -5, rows: [240, 96, 78, 52, 20] },
  "This month": { total: 2450, delta: -8, rows: [950, 520, 380, 350, 250] },
  "This year": { total: 28640, delta: 3, rows: [11180, 6020, 4580, 4120, 2740] },
} as const;
export const cats = [["Home & bills", "home", "#0284c7"], ["Shopping", "bag-handle", "#9333ea"], ["Food & dining", "restaurant", "#d97706"], ["Travel & transport", "car", "#0d9488"], ["Everything else", "grid", "#64748b"]] as const;
export const txns: [string, string, number, number, string][] = [["Tesco", "Food & dining", 42.6, 0, "cart"], ["TfL", "Travel & transport", 8.1, 0, "train"], ["Netflix", "Home & bills", 12.99, 1, "film"], ["Nike", "Shopping", 89.99, 1, "bag-handle"], ["British Gas", "Home & bills", 124, 2, "flame"], ["Pret", "Food & dining", 9.45, 2, "cafe"], ["Uber", "Travel & transport", 14.2, 3, "car"], ["Rent", "Home & bills", 780, 4, "home"], ["Boots", "Shopping", 23.5, 5, "medkit"], ["Padella", "Food & dining", 46, 6, "restaurant"], ["Spotify", "Home & bills", 11.99, 7, "musical-notes"], ["PureGym", "Everything else", 26.99, 8, "barbell"]];
export const subsList: [string, number, string, boolean][] = [["Netflix", 12.99, "film", true], ["Spotify", 11.99, "musical-notes", true], ["Disney+", 8.99, "sparkles", false], ["YouTube Premium", 11.99, "logo-youtube", true], ["Audiobooks", 8.99, "book", false], ["Cloud storage", 6.99, "cloud", true]];
