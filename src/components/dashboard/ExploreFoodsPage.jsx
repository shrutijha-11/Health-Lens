import { useState } from "react";
import { Icon } from "../Icons";
import { EXPLORE_FOOD_CATALOG } from "../../data/appFoodsData";

const CATEGORIES = ["All", "Breakfast", "Protein", "Dinner", "Fruits", "Snacks", "Beverages"];

export function ExploreFoodsPage({ favorites, onToggleFavorite, onAddFood, globalSearch }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [localQuery, setLocalQuery] = useState("");

  const query = (localQuery || globalSearch || "").trim().toLowerCase();

  const filtered = EXPLORE_FOOD_CATALOG.filter((item) => {
    const matchCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  return (
    <div className="md-col-stack">
      {/* Header Card */}
      <div className="pg-header-card">
        <div style={{ flex: 1, minWidth: 260 }}>
          <div className="eyebrow" style={{ marginBottom: 4 }}>REAL NUTRITION DATA &bull; HEALTH SCORES</div>
          <h1 className="pg-header-title">
            Explore <span>Nutrition</span>
          </h1>
          <p className="pg-header-sub">
            Discover healthy foods that fit your goals, check health scores, and add directly to your meal plan.
          </p>
        </div>

        <div className="md-search-box" style={{ maxWidth: 340, background: "rgba(255,255,255,0.78)" }}>
          <Icon name="search" size={17} color="#64748b" />
          <input
            type="text"
            placeholder="Search oats, paneer, salmon, smoothie..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="pg-pill-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`pg-pill ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Food Cards Grid */}
      <div className="ef-grid">
        {filtered.map((food) => {
          const isFav = favorites.includes(food.id);
          return (
            <div key={food.id} className="pg-glass-card ef-card">
              <div className="ef-img-wrap">
                <img src={food.img} alt={food.name} />
                <span className="ef-badge">{food.tag}</span>
                <button
                  type="button"
                  className="ef-fav-btn"
                  onClick={() => onToggleFavorite(food.id)}
                  aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                >
                  <Icon name="heart" size={16} color={isFav ? "#ef4444" : "#94a3b8"} />
                </button>
              </div>

              <div className="ef-card-top">
                <div>
                  <h4 style={{ fontSize: "0.98rem", fontWeight: 800, color: "#0f172a", marginBottom: 2 }}>
                    {food.name}
                  </h4>
                  <small style={{ fontSize: "0.76rem", color: "#64748b" }}>{food.serving}</small>
                </div>
                <div className="ef-score-ring">
                  <strong>{food.score}</strong>
                  <small>/100</small>
                </div>
              </div>

              <div className="mp-macro-strip" style={{ marginBottom: 6 }}>
                <div>
                  <small>Calories</small>
                  <strong>{food.kcal}</strong>
                </div>
                <div>
                  <small>Protein</small>
                  <strong>{food.protein}g</strong>
                </div>
                <div>
                  <small>Carbs</small>
                  <strong>{food.carbs}g</strong>
                </div>
                <div>
                  <small>Fats</small>
                  <strong>{food.fats}g</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%", borderRadius: 12, padding: "10px 14px", fontSize: "0.84rem" }}
                onClick={() => onAddFood(food)}
              >
                + Add to Today&apos;s Meals
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
