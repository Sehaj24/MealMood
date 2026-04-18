import { useRouter } from "next/router";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "../../styles/details.module.css";

type Props = { darkMode: boolean; toggleDarkMode: () => void };

// Placeholder detail data — Week 10 will fetch from Edamam by recipe ID
const placeholderDetail = {
  title: "Sample Recipe",
  image: "https://via.placeholder.com/400x300?text=Recipe+Image",
  calories: 520,
  protein: 32,
  fat: 18,
  carbs: 60,
  ingredients: [
    "2 cups flour",
    "1 tsp salt",
    "3 tbsp olive oil",
    "2 garlic cloves",
    "1 cup tomato sauce",
  ],
  dietLabels: ["High-Protein", "Balanced"],
};

export default function RecipeDetail({ darkMode, toggleDarkMode }: Props) {
  const router = useRouter();
  const { id } = router.query;

  // TODO Week 10: fetch real data from Edamam using the id
  const recipe = placeholderDetail;

  return (
    <div className="page-container">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className={styles.detailPage}>
        <Link href="/search" className={styles.backLink}>← Back to Search</Link>

        <div className={styles.detailCard}>
          <img src={recipe.image} alt={recipe.title} className={styles.detailImg} />
          <div className={styles.detailInfo}>
            <h1>{recipe.title}</h1>
            <div className={styles.dietTags}>
              {recipe.dietLabels.map((label) => (
                <span key={label} className="diet-tag">{label}</span>
              ))}
            </div>

            <h2>Ingredients</h2>
            <ul className={styles.ingredientList}>
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>

            <h2>Nutrition</h2>
            {/* Chart.js will go here in Week 12 */}
            <div className={styles.nutritionGrid}>
              <div className={styles.nutriBox}>
                <span className={styles.nutriValue}>{Math.round(recipe.calories)}</span>
                <span className={styles.nutriLabel}>Calories</span>
              </div>
              <div className={styles.nutriBox}>
                <span className={styles.nutriValue}>{recipe.protein}g</span>
                <span className={styles.nutriLabel}>Protein</span>
              </div>
              <div className={styles.nutriBox}>
                <span className={styles.nutriValue}>{recipe.fat}g</span>
                <span className={styles.nutriLabel}>Fat</span>
              </div>
              <div className={styles.nutriBox}>
                <span className={styles.nutriValue}>{recipe.carbs}g</span>
                <span className={styles.nutriLabel}>Carbs</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}