export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "1 ball fresh pizza dough",
      "1/2 cup crushed San Marzano tomatoes",
      "150g fresh mozzarella, sliced",
      "Handful of fresh basil leaves",
      "1 tbsp extra-virgin olive oil",
      "Pinch of sea salt",
    ],
    steps: [
      "Preheat your oven to its highest setting (250°C / 480°F) with a baking tray inside.",
      "Stretch the dough into a thin 12-inch round on parchment paper.",
      "Spread the crushed tomatoes evenly, leaving a small border for the crust.",
      "Top with sliced mozzarella and a pinch of salt.",
      "Bake for 10 to 12 minutes until the crust blisters and the cheese bubbles.",
      "Finish with fresh basil leaves and a drizzle of olive oil before slicing.",
    ],
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    emoji: "🍢",
    minutes: 30,
    difficulty: "Easy",
    cuisine: "Indian",
    ingredients: [
      "250g paneer, cut into cubes",
      "1/2 cup thick hung curd (yogurt)",
      "1 tbsp ginger-garlic paste",
      "1 tsp Kashmiri red chili powder",
      "1 tsp garam masala",
      "1 bell pepper and 1 red onion, cubed",
      "1 tbsp lemon juice and 1 tbsp oil",
    ],
    steps: [
      "Whisk yogurt, ginger-garlic paste, chili powder, garam masala, lemon juice, oil, and salt in a bowl.",
      "Coat the paneer, bell pepper, and onion cubes gently in the marinade and rest for 15 minutes.",
      "Thread the paneer and vegetables alternately onto skewers.",
      "Roast in a hot oven at 220°C (or grill on a tawa) for 12 to 15 minutes, turning once.",
      "Serve hot with mint chutney and sliced onions.",
    ],
  },
  {
    id: "shoyu-ramen",
    title: "Shoyu Ramen",
    emoji: "🍜",
    minutes: 45,
    difficulty: "Hard",
    cuisine: "Japanese",
    ingredients: [
      "2 packs fresh ramen noodles",
      "4 cups chicken or vegetable broth",
      "3 tbsp soy sauce (shoyu)",
      "1 tbsp mirin",
      "2 cloves garlic and 1-inch ginger, sliced",
      "2 soft-boiled eggs, halved",
      "Chopped scallions and nori sheets",
    ],
    steps: [
      "Simmer the broth with sliced garlic and ginger for 20 minutes to infuse the aromatics.",
      "Strain the broth and stir in soy sauce and mirin to taste.",
      "Boil the ramen noodles separately according to package instructions, then drain well.",
      "Divide the hot noodles into bowls and ladle the steaming shoyu broth over them.",
      "Top with halved soft-boiled eggs, chopped scallions, and a sheet of nori.",
    ],
  },
  {
    id: "avocado-toast",
    title: "Avocado Toast",
    emoji: "🥑",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 thick slices sourdough bread",
      "1 ripe avocado",
      "1/2 lemon, juiced",
      "Pinch of red chili flakes",
      "Flaky sea salt and cracked black pepper",
    ],
    steps: [
      "Toast the sourdough slices until golden and crisp.",
      "Scoop the avocado into a bowl and mash lightly with lemon juice, salt, and black pepper.",
      "Spread the mashed avocado generously over the warm toast.",
      "Sprinkle with red chili flakes and serve immediately.",
    ],
  },
  {
    id: "street-tacos",
    title: "Street Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "6 small corn tortillas",
      "250g spiced black beans or grilled protein",
      "1/2 cup finely diced white onion",
      "1/4 cup chopped fresh cilantro",
      "2 limes, cut into wedges",
      "Salsa verde to serve",
    ],
    steps: [
      "Warm the corn tortillas on a dry skillet for 30 seconds per side until pliable.",
      "Cook and season your filling with cumin, garlic, and salt until hot.",
      "Spoon the filling onto the center of each warm tortilla.",
      "Top with diced white onion, fresh cilantro, and salsa verde.",
      "Squeeze fresh lime juice over the top right before eating.",
    ],
  },
  {
    id: "pad-thai",
    title: "Pad Thai",
    emoji: "🥘",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Thai",
    ingredients: [
      "200g flat rice noodles",
      "2 tbsp tamarind paste",
      "2 tbsp soy sauce or fish sauce",
      "1 tbsp brown sugar",
      "1 cup bean sprouts",
      "1/3 cup roasted peanuts, crushed",
      "2 eggs and 3 chopped green onions",
    ],
    steps: [
      "Soak the rice noodles in warm water for 15 minutes until tender but firm, then drain.",
      "Mix tamarind paste, soy sauce, and brown sugar in a small bowl to make the sauce.",
      "Stir-fry the eggs briefly in a hot wok, then add the drained noodles and pour in the sauce.",
      "Toss continuously over high heat for 2 to 3 minutes until the noodles absorb the sauce.",
      "Fold in bean sprouts and green onions, then plate topped with crushed peanuts.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}