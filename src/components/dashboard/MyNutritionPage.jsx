import { Icon } from "../Icons";

export function MyNutritionPage({ meals, goals, waterCups, onToggleMeal }) {
  const loggedMeals = meals.filter((m) => m.logged);
  const totalKcal = loggedMeals.reduce((s, m) => s + m.kcal, 0);
  const totalProtein = loggedMeals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = loggedMeals.reduce((s, m) => s + m.carbs, 0);
  const totalFats = loggedMeals.reduce((s, m) => s + m.fats, 0);
  const totalFiber = Math.round(totalCarbs * 0.16);

  const kcalPct = Math.min(100, Math.round((totalKcal / goals.calories) * 100));
  const ringCircumference = 251.2;
  const ringOffset = ringCircumference - (ringCircumference * kcalPct) / 100;

  const micronutrients = [
    { name: "Dietary Fiber", value: `${totalFiber}g`, target: "30g", pct: Math.min(100, Math.round((totalFiber / 30) * 100)), color: "#16a34a" },
    { name: "Vitamin C", value: "78mg", target: "90mg", pct: 86, color: "#f97316" },
    { name: "Calcium", value: "820mg", target: "1,000mg", pct: 82, color: "#0ea5e9" },
    { name: "Iron", value: "14mg", target: "18mg", pct: 78, color: "#8b5cf6" },
  ];

  return (
    <div className="md-col-stack">
      <div className="pg-header-card">
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>DETAILED MACRO &amp; MICRO BREAKDOWN</div>
          <h1 className="pg-header-title">
            My <span>Nutrition</span>
          </h1>
          <p className="pg-header-sub">
            Real-time calorie, macronutrient, and micronutrient analysis from your logged meals.
          </p>
        </div>
        <span className="md-count-pill">{loggedMeals.length} meals analyzed today</span>
      </div>

      <div className="pr-grid-2">
        {/* Calorie Ring & Macros */}
        <div className="pg-glass-card">
          <div className="md-panel-header">
            <div>
              <h3>Calorie &amp; Macro Balance</h3>
              <p>{totalKcal} kcal consumed of {goals.calories} kcal goal</p>
            </div>
            <span className="md-kpi-badge md-badge-green">{kcalPct}%</span>
          </div>

          <div className="md-ring-section">
            <div className="md-ring-box">
              <svg width="124" height="124" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="rgba(226,232,240,0.8)" strokeWidth="9" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#16a34a"
                  strokeWidth="9"
                  fill="none"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                  style={{ transition: "stroke-dashoffset 0.5s ease" }}
                />
              </svg>
              <div className="md-ring-center">
                <strong>{totalKcal}</strong>
                <span>kcal</span>
              </div>
            </div>

            <div className="md-macro-bars">
              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Protein ({Math.round((totalProtein * 4 / Math.max(1, totalKcal)) * 100)}%)</span>
                  <strong>{totalProtein}g / {goals.protein}g</strong>
                </div>
                <div className="md-macro-track">
                  <div className="md-macro-fill" style={{ width: `${Math.min(100, (totalProtein / goals.protein) * 100)}%`, background: "#16a34a" }} />
                </div>
              </div>
              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Carbs ({Math.round((totalCarbs * 4 / Math.max(1, totalKcal)) * 100)}%)</span>
                  <strong>{totalCarbs}g / 250g</strong>
                </div>
                <div className="md-macro-track">
                  <div className="md-macro-fill" style={{ width: `${Math.min(100, (totalCarbs / 250) * 100)}%`, background: "#0ea5e9" }} />
                </div>
              </div>
              <div className="md-macro-row">
                <div className="md-macro-head">
                  <span>Fats ({Math.round((totalFats * 9 / Math.max(1, totalKcal)) * 100)}%)</span>
                  <strong>{totalFats}g / 70g</strong>
                </div>
                <div className="md-macro-track">
                  <div className="md-macro-fill" style={{ width: `${Math.min(100, (totalFats / 70) * 100)}%`, background: "#f59e0b" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Micronutrients & Hydration */}
        <div className="pg-glass-card">
          <div className="md-panel-header">
            <div>
              <h3>Micronutrients &amp; Hydration</h3>
              <p>Essential vitamins, minerals &amp; water balance</p>
            </div>
            <span className="md-kpi-badge md-badge-green">{waterCups}/{goals.water} cups</span>
          </div>

          <div className="md-macro-bars">
            {micronutrients.map((item) => (
              <div key={item.name} className="md-macro-row">
                <div className="md-macro-head">
                  <span>{item.name}</span>
                  <strong>{item.value} / {item.target}</strong>
                </div>
                <div className="md-macro-track">
                  <div className="md-macro-fill" style={{ width: `${item.pct}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Logged Food Breakdown */}
      <div className="pg-glass-card">
        <div className="md-panel-header">
          <div>
            <h3>Today&apos;s Nutrition Log</h3>
            <p>Toggle meals to see how each food affects your daily nutrient totals</p>
          </div>
        </div>
        <div className="md-meals-list">
          {meals.map((meal) => (
            <div key={meal.id} className={`md-meal-row ${meal.logged ? "logged" : ""}`}>
              <img src={meal.img} alt={meal.name} className="md-meal-img" />
              <div className="md-meal-info">
                <div className="md-meal-meta">
                  <span className="md-meal-slot">{meal.slot}</span>
                  <span>&bull; {meal.time}</span>
                </div>
                <h4>{meal.name}</h4>
                <div className="md-meal-macros">
                  <span>{meal.kcal} kcal</span>
                  <span>&bull; {meal.protein}g Protein</span>
                  <span>&bull; {meal.carbs}g Carbs</span>
                  <span>&bull; {meal.fats}g Fats</span>
                </div>
              </div>
              <button
                type="button"
                className={`md-meal-toggle ${meal.logged ? "is-logged" : ""}`}
                onClick={() => onToggleMeal(meal.id)}
              >
                {meal.logged ? (
                  <>
                    <Icon name="check" size={14} color="#ffffff" /> Included
                  </>
                ) : (
                  "+ Include"
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
