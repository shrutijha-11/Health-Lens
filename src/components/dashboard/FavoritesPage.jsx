import { useState } from "react";
import { Icon } from "../Icons";
import { EXPLORE_FOOD_CATALOG } from "../../data/appFoodsData";

export function FavoritesPage({ favorites, onToggleFavorite, onAddFood, onGoExplore }) {
  const [filter, setFilter] = useState("All");

  const favoriteItems = EXPLORE_FOOD_CATALOG.filter((item) => favorites.includes(item.id));
  const categories = ["All", ...Array.from(new Set(favoriteItems.map((i) => i.category)))];
  const visible =
    filter === "All" ? favoriteItems : favoriteItems.filter((i) => i.category === filter);

  return (
    <div className="md-col-stack">
      <div className="pg-header-card">
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>SAVED FOODS &amp; MEALS</div>
          <h1 className="pg-header-title">
            Your <span>Favorites</span> ❤️
          </h1>
          <p className="pg-header-sub">
            Quickly access the healthy foods and meals you love and add them to today&apos;s plan.
          </p>
        </div>
        <span className="md-count-pill">{favoriteItems.length} saved items</span>
      </div>

      {favoriteItems.length === 0 ? (
        <div className="pg-glass-card" style={{ textAlign: "center", padding: "44px 24px" }}>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>
            No favorite foods saved yet
          </h3>
          <p style={{ fontSize: "0.9rem", color: "#64748b", marginBottom: 18 }}>
            Tap the heart icon on any food in Explore Foods to save it here.
          </p>
          <button type="button" className="btn btn-primary btn-pill" onClick={onGoExplore}>
            Explore Foods <Icon name="arrow" size={16} />
          </button>
        </div>
      ) : (
        <>
          <div className="pg-pill-row">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pg-pill ${filter === cat ? "active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ef-grid">
            {visible.map((food) => (
              <div key={food.id} className="pg-glass-card ef-card">
                <div className="ef-img-wrap">
                  <img src={food.img} alt={food.name} />
                  <span className="ef-badge">{food.tag}</span>
                  <button
                    type="button"
                    className="ef-fav-btn"
                    onClick={() => onToggleFavorite(food.id)}
                    aria-label="Remove from favorites"
                  >
                    <Icon name="heart" size={16} color="#ef4444" />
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
                  + Add to Meal Plan
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
