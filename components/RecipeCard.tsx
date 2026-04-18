import Link from "next/link";

type Props = {
  id: string;
  title: string;
  image: string;
  calories: number;
  dietLabels: string[];
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
};

export default function RecipeCard({
  id,
  title,
  image,
  calories,
  dietLabels,
  isFavourite,
  onToggleFavourite,
}: Props) {
  return (
    <div className="recipe-card">
      <img src={image} alt={title} className="recipe-img" />
      <div className="recipe-info">
        <h3 className="recipe-title">{title}</h3>
        <div className="diet-tags">
          {dietLabels.slice(0, 3).map((label) => (
            <span key={label} className="diet-tag">{label}</span>
          ))}
        </div>
        <p className="recipe-calories">🔥 {Math.round(calories)} kcal</p>
        <div className="card-actions">
          <Link href={`/recipe/${encodeURIComponent(id)}`} className="view-btn">
            View Recipe →
          </Link>
          <button
            className={`fav-btn ${isFavourite ? "fav-active" : ""}`}
            onClick={() => onToggleFavourite(id)}
          >
            {isFavourite ? "♥ Saved" : "♡ Save"}
          </button>
        </div>
      </div>
    </div>
  );
}