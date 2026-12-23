import { useState } from "react";
import { Icon } from "../Icons";
import { EXPLORE_FOOD_CATALOG } from "../../data/appFoodsData";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function MealPlanPage({ meals, onToggleMeal, onAddFood, goals, waterCups, onWaterIncrement, showToast }) {
  const [selectedDay, setSelectedDay] = useState("Mon");

  const loggedMeals = meals.filter((m) => m.logged);
  const totalKcal = loggedMeals.reduce((s, m) => s + m.kcal, 0);
  const totalProtein = loggedMeals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = loggedMeals.reduce((s, m) => s + m.carbs, 0);
  const totalFats = loggedMeals.reduce((s, m) => s + m.fats, 0);

  const handleReplaceMeal = (mealId) => {
    const candidates = EXPLORE_FOOD_CATALOG.filter((f) => !meals.some((m) => m.name === f.name));
    if (candidates.length === 0) {
      showToast("All catalog meals are already in your plan!");
      return;
    }
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    onAddFood(pick, mealId);
  };

  const handleGeneratePlan = () => {
    showToast(`Generated fresh balanced meal plan for ${selectedDay}!`);
  };

  return (
    <div className="md-col-stack">
      {/* Glassmorphic Header */}
      <div className="pg-header-card">
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>PERSONALIZED WEEKLY SCHEDULE</div>
          <h1 className="pg-header-title">
            Your <span>Meal Plan</span>
          </h1>
          <p className="pg-header-sub">
            Balanced, nutritious campus-friendly meals tailored to your daily targets.
          </p>
        </div>
        <div className="pg-header-actions">
          <button type="button" className="btn btn-primary btn-pill" onClick={handleGeneratePlan}>
            Generate Meal Plan <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>

      {/* Day Selector Pills */}
      <div className="pg-pill-row">
        {DAYS.map((day) => (
          <button
            key={day}
            type="button"
            className={`pg-pill ${selectedDay === day ? "active" : ""}`}
            onClick={() => setSelectedDay(day)}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Main Split: 4 Meal Slot Cards + Right Summary */}
      <div className="md-content-grid">
        <div className="mp-grid">
          {meals.map((meal) => (
            <div key={meal.id} className="pg-glass-card">
              <div className="mp-card-head">
                <div className="mp-slot-title">
                  <span className="mp-slot-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                    <Icon name="utensils" size={18} color="#16a34a" />
                  </span>
                  <div>
                    <strong style={{ fontSize: "0.95rem", color: "#0f172a" }}>{meal.slot}</strong>
                    <div style={{ fontSize: "0.74rem", color: "#64748b" }}>{meal.time}</div>
                  </div>
                </div>
                <span className="md-kpi-badge md-badge-green">{meal.tag}</span>
              </div>

              <div className="mp-meal-body">
                <img src={meal.img} alt={meal.name} className="mp-meal-img" />
                <div>
                  <h4 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", marginBottom: 4 }}>
                    {meal.name}
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "#475569", lineHeight: 1.45 }}>
                    Freshly balanced portion for steady energy and focus.
                  </p>
                </div>
              </div>

              <div className="mp-macro-strip">
                <div>
                  <small>Calories</small>
                  <strong>{meal.kcal}</strong>
                </div>
                <div>
                  <small>Protein</small>
                  <strong>{meal.protein}g</strong>
                </div>
                <div>
                  <small>Carbs</small>
                  <strong>{meal.carbs}g</strong>
                </div>
                <div>
                  <small>Fats</small>
                  <strong>{meal.fats}g</strong>
                </div>
              </div>

              <div className="mp-card-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ borderRadius: 12, padding: "9px 12px", fontSize: "0.82rem" }}
                  onClick={() => handleReplaceMeal(meal.id)}
                >
                  Swap Meal
                </button>
                <button
                  type="button"
                  className={`btn ${meal.logged ? "btn-outline" : "btn-primary"}`}
                  style={{ borderRadius: 12, padding: "9px 12px", fontSize: "0.82rem" }}
                  onClick={() => onToggleMeal(meal.id)}
                >
                  {meal.logged ? "Logged ✓" : "+ Log Meal"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Summary Column */}
        <div className="md-col-stack">
          <div className="pg-glass-card">
            <div className="md-panel-header">
              <div>
                <h3>Daily Nutrition Targets</h3>
                <p>Live progress for {selectedDay}</p>
              </div>
            </div>

            <div className="md-macro-bars">
              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Calories</span>
                  <strong>{totalKcal} / {goals.calories} kcal</strong>
                </div>
                <div className="md-macro-track">
                  <div
                    className="md-macro-fill"
                    style={{ width: `${Math.min(100, (totalKcal / goals.calories) * 100)}%`, background: "#f97316" }}
                  />
                </div>
              </div>

              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Protein</span>
                  <strong>{totalProtein}g / {goals.protein}g</strong>
                </div>
                <div className="md-macro-track">
                  <div
                    className="md-macro-fill"
                    style={{ width: `${Math.min(100, (totalProtein / goals.protein) * 100)}%`, background: "#16a34a" }}
                  />
                </div>
              </div>

              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Carbs</span>
                  <strong>{totalCarbs}g / 250g</strong>
                </div>
                <div className="md-macro-track">
                  <div
                    className="md-macro-fill"
                    style={{ width: `${Math.min(100, (totalCarbs / 250) * 100)}%`, background: "#0ea5e9" }}
                  />
                </div>
              </div>

              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Fats</span>
                  <strong>{totalFats}g / 70g</strong>
                </div>
                <div className="md-macro-track">
                  <div
                    className="md-macro-fill"
                    style={{ width: `${Math.min(100, (totalFats / 70) * 100)}%`, background: "#f59e0b" }}
                  />
                </div>
              </div>

              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Water</span>
                  <strong>{waterCups} / {goals.water} cups</strong>
                </div>
                <div className="md-macro-track">
                  <div
                    className="md-macro-fill"
                    style={{ width: `${Math.min(100, (waterCups / goals.water) * 100)}%`, background: "#0284c7" }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-outline md-water-quick-btn"
              style={{ width: "100%", marginTop: 18 }}
              onClick={() => {
                onWaterIncrement();
                showToast("Logged +1 cup of water!");
              }}
            >
              <Icon name="drop" size={16} /> +1 Cup Water
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
