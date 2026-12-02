export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    emoji: "🍢",
    minutes: 30,
    difficulty: "Easy",
    cuisine: "Indian",
  },
  {
    id: "shoyu-ramen",
    title: "Shoyu Ramen",
    emoji: "🍜",
    minutes: 45,
    difficulty: "Hard",
    cuisine: "Japanese",
  },
  {
    id: "avocado-toast",
    title: "Avocado Toast",
    emoji: "🥑",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "American",
  },
  {
    id: "street-tacos",
    title: "Street Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
  },
  {
    id: "pad-thai",
    title: "Pad Thai",
    emoji: "🥘",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Thai",
  },
];