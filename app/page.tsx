import RecipeGrid from "./components/RecipeGrid";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Find your next bite.</h1>
        <p>Simple, tasty recipes ready whenever you are.</p>
      </section>

      <RecipeGrid recipes={recipes} />
    </main>
  );
}