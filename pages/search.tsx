import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RecipeCard from "../components/RecipeCard";
import LoadingSpinner from "../components/LoadingSpinner";
import styles from "../styles/search.module.css";

type Recipe = {
  id: string;
  title: string;
  image: string;
  calories: number;
  dietLabels: string[];
};

type Props = { darkMode: boolean; toggleDarkMode: () => void };

// Placeholder data — will be replaced with Edamam API in Week 10
const placeholderRecipes: Recipe[] = [
  { id: "1", title: "Spaghetti Bolognese", image: "https://via.placeholder.com/300x200?text=Pasta", calories: 520, dietLabels: ["High-Protein"] },
  { id: "2", title: "Vegan Buddha Bowl", image: "https://via.placeholder.com/300x200?text=Buddha+Bowl", calories: 380, dietLabels: ["Vegan", "Gluten-Free"] },
  { id: "3", title: "Grilled Chicken Salad", image: "https://via.placeholder.com/300x200?text=Salad", calories: 290, dietLabels: ["Low-Fat", "High-Protein"] },
  { id: "4", title: "Beef Tacos", image: "https://via.placeholder.com/300x200?text=Tacos", calories: 450, dietLabels: ["High-Protein"] },
  { id: "5", title: "Avocado Toast", image: "https://via.placeholder.com/300x200?text=Toast", calories: 310, dietLabels: ["Vegan"] },
  { id: "6", title: "Salmon Sushi", image: "https://via.placeholder.com/300x200?text=Sushi", calories: 420, dietLabels: ["Gluten-Free"] },
];

const dietOptions = ["All", "Vegan", "Gluten-Free", "High-Protein", "Low-Fat"];

// TODO Week 10: replace this with real Edamam API fetch
async function fetchRecipesFromAPI(query: string): Promise<Recipe[]> {
  // const res = await fetch(`/api/search?q=${query}`);
  // const data = await res.json();
  // return data.hits.map(...);
  return Promise.resolve(
    placeholderRecipes.filter((r) =>
      r.title.toLowerCase().includes(query.toLowerCase())
    )
  );
}

export default function Search({ darkMode, toggleDarkMode }: Props) {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [dietFilter, setDietFilter] = useState("All");
  const [sortByCalories, setSortByCalories] = useState(false);
  const [favourites, setFavourites] = useState<string[]>([]);

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter something to search!");
      return;
    }
    setError("");
    setLoading(true);
    setSearched(true);
    try {
      const results = await fetchRecipesFromAPI(query);
      setRecipes(results);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const toggleFavourite = (id: string) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const filteredRecipes = recipes
    .filter((r) => dietFilter === "All" || r.dietLabels.includes(dietFilter))
    .sort((a, b) => (sortByCalories ? a.calories - b.calories : 0));

  return (
    <div className="page-container">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className={styles.searchPage}>
        <h1 className={styles.heading}>Search Recipes 🔍</h1>

        {/* Search Bar */}
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Type a food or ingredient..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className={styles.searchInput}
          />
          <button onClick={handleSearch} className={styles.searchBtn}>Search</button>
        </div>

        {error && <p className={styles.errorMsg}>{error}</p>}

        {/* Filters */}
        {searched && !loading && (
          <div className={styles.filters}>
            <div className={styles.dietFilter}>
              {dietOptions.map((opt) => (
                <button
                  key={opt}
                  className={`${styles.filterBtn} ${dietFilter === opt ? styles.active : ""}`}
                  onClick={() => setDietFilter(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
            <button
              className={`${styles.filterBtn} ${sortByCalories ? styles.active : ""}`}
              onClick={() => setSortByCalories((prev) => !prev)}
            >
              {sortByCalories ? "✓ Sorted by Calories" : "Sort by Calories"}
            </button>
          </div>
        )}

        {/* Results */}
        {loading && <LoadingSpinner />}

        {!loading && searched && filteredRecipes.length === 0 && (
          <p className={styles.noResults}>No recipes found. Try something else!</p>
        )}

        {!loading && (
          <div className={styles.resultsGrid}>
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                {...recipe}
                isFavourite={favourites.includes(recipe.id)}
                onToggleFavourite={toggleFavourite}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}