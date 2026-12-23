import { useState } from "react";
import { BrandLogo, Icon } from "./Icons";
import { FlyingLeaves } from "./FlyingLeaves";
import { MealPlanPage } from "./dashboard/MealPlanPage";
import { MyNutritionPage } from "./dashboard/MyNutritionPage";
import { ExploreFoodsPage } from "./dashboard/ExploreFoodsPage";
import { ProgressPage } from "./dashboard/ProgressPage";
import { GoalsPage } from "./dashboard/GoalsPage";
import { FavoritesPage } from "./dashboard/FavoritesPage";
import { ScanFoodPage } from "./dashboard/ScanFoodPage";
import breakfastImg from "../../assets/images/breakfast.jpg";
import lunchImg from "../../assets/images/lunch.jpg";
import dinnerImg from "../../assets/images/dinner.jpg";
import snacksImg from "../../assets/images/snacks.jpg";
import fruitsImg from "../../assets/images/fruits.jpg";
import proteinImg from "../../assets/images/protein.jpg";
import foodLeftImg from "../../assets/images/login-food-left.png";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Dashboard", icon: "chart" },
  { id: "meals", label: "Meal Plan", icon: "utensils" },
  { id: "nutrition", label: "My Nutrition", icon: "leaf" },
  { id: "explore", label: "Explore Foods", icon: "search" },
  { id: "scan", label: "Scan Food", icon: "scanner" },
  { id: "progress", label: "Progress", icon: "trend" },
  { id: "goals", label: "Goals", icon: "target" },
  { id: "favorites", label: "Favorites", icon: "heart" },
];

const INITIAL_MEALS = [
  {
    id: "m1",
    slot: "Breakfast",
    time: "8:15 AM",
    name: "Oatmeal Bowl with Berries",
    kcal: 320,
    protein: 14,
    carbs: 48,
    fats: 7,
    tag: "High Fiber",
    img: breakfastImg,
    logged: true,
  },
  {
    id: "m2",
    slot: "Lunch",
    time: "1:10 PM",
    name: "Grilled Chicken Quinoa Bowl",
    kcal: 450,
    protein: 38,
    carbs: 44,
    fats: 12,
    tag: "High Protein",
    img: lunchImg,
    logged: true,
  },
  {
    id: "m3",
    slot: "Snack",
    time: "4:30 PM",
    name: "Berry & Kiwi Antioxidant Cup",
    kcal: 190,
    protein: 7,
    carbs: 32,
    fats: 4,
    tag: "Vitamins",
    img: fruitsImg,
    logged: true,
  },
  {
    id: "m4",
    slot: "Dinner",
    time: "7:45 PM",
    name: "Herb-Glazed Salmon & Greens",
    kcal: 490,
    protein: 40,
    carbs: 28,
    fats: 18,
    tag: "Omega-3",
    img: dinnerImg,
    logged: false,
  },
];

const RECOMMENDED_FOODS = [
  {
    id: "r1",
    name: "Roasted Almonds & Energy Bites",
    kcal: 190,
    protein: 7,
    carbs: 18,
    fats: 11,
    tag: "Smart Snack",
    img: snacksImg,
  },
  {
    id: "r2",
    name: "Chicken & Soft-Boiled Egg Plate",
    kcal: 380,
    protein: 42,
    carbs: 12,
    fats: 16,
    tag: "Muscle Fuel",
    img: proteinImg,
  },
];

const WEEKLY_DATA = [
  { day: "Mon", pct: 82, kcal: 1640 },
  { day: "Tue", pct: 74, kcal: 1480 },
  { day: "Wed", pct: 91, kcal: 1820 },
  { day: "Thu", pct: 78, kcal: 1560 },
  { day: "Fri", pct: 88, kcal: 1760 },
  { day: "Sat", pct: 69, kcal: 1380 },
  { day: "Sun", pct: 94, kcal: 1880 },
];

export function MainDashboard({
  user,
  waterCups,
  onWaterIncrement,
  onWaterDecrement,
  onLogout,
  onGoLanding,
  onOpenModal,
}) {
  const [activeSidebar, setActiveSidebar] = useState("overview");
  const [meals, setMeals] = useState(INITIAL_MEALS);
  const [favorites, setFavorites] = useState(["f1", "f2", "f3", "f5"]);
  const [goals, setGoals] = useState({
    primary: "Healthy Lifestyle",
    calories: 2000,
    protein: 100,
    water: 8,
    exerciseDays: 5,
  });
  const [searchText, setSearchText] = useState("");
  const [toast, setToast] = useState("");

  const displayName = user?.name || "Rana";
  const loggedMeals = meals.filter((m) => m.logged);
  const totalKcal = loggedMeals.reduce((sum, m) => sum + m.kcal, 0);
  const totalProtein = loggedMeals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = loggedMeals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = loggedMeals.reduce((sum, m) => sum + m.fats, 0);

  const kcalGoal = goals.calories;
  const proteinGoal = goals.protein;
  const kcalPct = Math.min(100, Math.round((totalKcal / kcalGoal) * 100));
  const proteinPct = Math.min(100, Math.round((totalProtein / proteinGoal) * 100));
  const waterPct = Math.min(100, Math.round((waterCups / goals.water) * 100));
  const healthScore = Math.min(98, 72 + Math.round((kcalPct * 0.12) + (proteinPct * 0.1) + (waterCups * 0.8)));

  const ringCircumference = 251.2;
  const ringOffset = ringCircumference - (ringCircumference * kcalPct) / 100;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const toggleMealLogged = (id) => {
    setMeals((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const nextLogged = !m.logged;
        showToast(nextLogged ? `Logged "${m.name}" (+${m.kcal} kcal)` : `Removed "${m.name}" from today`);
        return { ...m, logged: nextLogged };
      })
    );
  };

  const toggleFavorite = (foodId) => {
    setFavorites((prev) => {
      const exists = prev.includes(foodId);
      showToast(exists ? "Removed from Favorites" : "Saved to Favorites ❤️");
      return exists ? prev.filter((id) => id !== foodId) : [...prev, foodId];
    });
  };

  const addRecommendedMeal = (item, replaceId = null) => {
    if (replaceId) {
      setMeals((prev) =>
        prev.map((m) =>
          m.id === replaceId
            ? {
                ...m,
                name: item.name,
                kcal: item.kcal,
                protein: item.protein,
                carbs: item.carbs,
                fats: item.fats,
                tag: item.tag,
                img: item.img,
              }
            : m
        )
      );
      showToast(`Swapped meal to "${item.name}"`);
      return;
    }

    const exists = meals.some((m) => m.name === item.name);
    if (exists) {
      showToast(`"${item.name}" is already in today's plan`);
      return;
    }
    setMeals((prev) => [
      ...prev,
      {
        id: `rec-${Date.now()}`,
        slot: item.category || "Extra",
        time: "Just now",
        name: item.name,
        kcal: item.kcal,
        protein: item.protein,
        carbs: item.carbs,
        fats: item.fats,
        tag: item.tag,
        img: item.img,
        logged: true,
      },
    ]);
    showToast(`Added "${item.name}" to today's meals`);
  };

  const filteredMeals = meals.filter(
    (m) =>
      m.name.toLowerCase().includes(searchText.toLowerCase()) ||
      m.slot.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="md-shell">
      <FlyingLeaves />

      {/* Top App Navbar */}
      <header className="md-topbar">
        <div className="md-topbar-inner">
          <button type="button" className="md-brand" onClick={() => setActiveSidebar("overview")}>
            <BrandLogo size={30} />
            <span>HealthLens</span>
          </button>

          <div className="md-search-box">
            <Icon name="search" size={17} color="#64748b" />
            <input
              type="text"
              placeholder="Search meals, calories, or nutrition..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <div className="md-topbar-actions">
            <button
              type="button"
              className="btn btn-outline md-landing-btn"
              onClick={onGoLanding}
              title="View public landing page"
            >
              Landing Page
            </button>

            <button
              type="button"
              className={`md-icon-pill ${activeSidebar === "scan" ? "active" : ""}`}
              onClick={() => {
                setActiveSidebar("scan");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              title="Scan Your Food"
              aria-label="Scan Your Food"
            >
              <Icon name="scanner" size={18} color="#16a34a" />
            </button>

            <button
              type="button"
              className="md-icon-pill"
              onClick={() => onOpenModal({ type: "search" })}
              title="Nutrition Explorer"
              aria-label="Nutrition Explorer"
            >
              <Icon name="leaf" size={18} color="#16a34a" />
            </button>

            <div className="md-user-chip">
              <span className="md-user-avatar">{displayName.charAt(0).toUpperCase()}</span>
              <div className="md-user-meta">
                <strong>{displayName}</strong>
                <small>Student Plan</small>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Body Layout: Sidebar + Main Content */}
      <div className="md-layout">
        {/* Left Sidebar */}
        <aside className="md-sidebar">
          <nav className="md-sidebar-nav" aria-label="Dashboard navigation">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`md-nav-item ${activeSidebar === item.id ? "active" : ""}`}
                onClick={() => {
                  setActiveSidebar(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span className="md-nav-icon">
                  <Icon name={item.icon} size={18} />
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="md-sidebar-bottom">
            <div className="md-sidebar-promo">
              <div className="md-promo-badge">12 Day Streak 🔥</div>
              <h4>Stay Consistent!</h4>
              <p>Small daily choices build lasting campus wellness.</p>
            </div>

            <button type="button" className="md-logout-btn" onClick={onLogout}>
              <Icon name="arrow" size={16} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md-main">
          {toast && <div className="md-toast">{toast}</div>}

          {activeSidebar === "meals" ? (
            <MealPlanPage
              meals={meals}
              onToggleMeal={toggleMealLogged}
              onAddFood={addRecommendedMeal}
              goals={goals}
              waterCups={waterCups}
              onWaterIncrement={onWaterIncrement}
              showToast={showToast}
            />
          ) : activeSidebar === "nutrition" ? (
            <MyNutritionPage
              meals={meals}
              goals={goals}
              waterCups={waterCups}
              onToggleMeal={toggleMealLogged}
            />
          ) : activeSidebar === "explore" ? (
            <ExploreFoodsPage
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddFood={addRecommendedMeal}
              globalSearch={searchText}
            />
          ) : activeSidebar === "scan" ? (
            <ScanFoodPage
              onAddFood={addRecommendedMeal}
              showToast={showToast}
            />
          ) : activeSidebar === "progress" ? (
            <ProgressPage waterCups={waterCups} />
          ) : activeSidebar === "goals" ? (
            <GoalsPage
              goals={goals}
              onUpdateGoals={setGoals}
              meals={meals}
              waterCups={waterCups}
              showToast={showToast}
            />
          ) : activeSidebar === "favorites" ? (
            <FavoritesPage
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddFood={addRecommendedMeal}
              onGoExplore={() => setActiveSidebar("explore")}
            />
          ) : (
            <>
              {/* Greeting Banner */}
          <section className="md-hero-banner">
            <div className="md-hero-copy">
              <div className="eyebrow" style={{ marginBottom: 6 }}>
                DAILY WELLNESS OVERVIEW &bull; {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
              </div>
              <h1>
                Good {new Date().getHours() < 12 ? "Morning" : new Date().getHours() < 17 ? "Afternoon" : "Evening"},{" "}
                <span className="md-hero-accent">{displayName}!</span> 👋
              </h1>
              <p>
                &ldquo;Small steps today lead to a healthier, happier you tomorrow.&rdquo; You&apos;ve reached{" "}
                <strong>{kcalPct}%</strong> of your daily calorie goal.
              </p>

              <div className="md-hero-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-pill"
                  onClick={() => setActiveSidebar("explore")}
                >
                  + Explore &amp; Log Food <Icon name="arrow" size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline md-water-quick-btn"
                  onClick={() => {
                    onWaterIncrement();
                    showToast("Logged +1 cup of water!");
                  }}
                >
                  <Icon name="drop" size={16} /> Log Water (+1 Cup)
                </button>
              </div>
            </div>

            <div className="md-hero-visual">
              <div className="md-hero-note">
                Good Food<br />Better Mood<br />Brighter Days ♡
              </div>
              <img
                src={foodLeftImg}
                alt="Healthy chicken salad bowl"
                className="md-hero-bowl"
                draggable="false"
              />
            </div>
          </section>

          {/* 4 KPI Summary Cards */}
          <section className="md-kpi-grid" aria-label="Daily nutrition summary">
            <div className="md-kpi-card">
              <div className="md-kpi-top">
                <div className="md-kpi-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                  <Icon name="heart" size={20} color="#16a34a" />
                </div>
                <span className="md-kpi-badge md-badge-green">Great!</span>
              </div>
              <div className="md-kpi-label">Health Score</div>
              <div className="md-kpi-value">
                {healthScore} <span>/ 100</span>
              </div>
              <div className="md-kpi-bar">
                <div className="md-kpi-fill" style={{ width: `${healthScore}%`, background: "#16a34a" }} />
              </div>
            </div>

            <div className="md-kpi-card">
              <div className="md-kpi-top">
                <div className="md-kpi-icon" style={{ background: "#ffedd5", color: "#f97316" }}>
                  <Icon name="flame" size={20} />
                </div>
                <span className="md-kpi-badge md-badge-orange">{kcalPct}%</span>
              </div>
              <div className="md-kpi-label">Calories Consumed</div>
              <div className="md-kpi-value">
                {totalKcal.toLocaleString()} <span>/ {kcalGoal.toLocaleString()} kcal</span>
              </div>
              <div className="md-kpi-bar">
                <div className="md-kpi-fill" style={{ width: `${kcalPct}%`, background: "#f97316" }} />
              </div>
            </div>

            <div className="md-kpi-card">
              <div className="md-kpi-top">
                <div className="md-kpi-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                  <Icon name="leaf" size={20} color="#16a34a" />
                </div>
                <span className="md-kpi-badge md-badge-green">{proteinPct}%</span>
              </div>
              <div className="md-kpi-label">Protein Intake</div>
              <div className="md-kpi-value">
                {totalProtein}g <span>/ {proteinGoal}g</span>
              </div>
              <div className="md-kpi-bar">
                <div className="md-kpi-fill" style={{ width: `${proteinPct}%`, background: "#22c55e" }} />
              </div>
            </div>

            <div className="md-kpi-card">
              <div className="md-kpi-top">
                <div className="md-kpi-icon" style={{ background: "#e0f2fe", color: "#0ea5e9" }}>
                  <Icon name="drop" size={20} />
                </div>
                <div className="md-water-controls">
                  <button type="button" onClick={onWaterDecrement} aria-label="Decrease water">-</button>
                  <button type="button" onClick={onWaterIncrement} aria-label="Increase water">+</button>
                </div>
              </div>
              <div className="md-kpi-label">Hydration</div>
              <div className="md-kpi-value">
                {waterCups} <span>/ 8 cups</span>
              </div>
              <div className="md-kpi-bar">
                <div className="md-kpi-fill" style={{ width: `${waterPct}%`, background: "#0ea5e9" }} />
              </div>
            </div>
          </section>

          {/* Main 2-Column Workspace */}
          <section className="md-content-grid">
            {/* Left Column: Meals + Weekly Chart */}
            <div className="md-col-stack">
              {/* Today's Meals Card */}
              <div className="md-panel">
                <div className="md-panel-header">
                  <div>
                    <h3>Today&apos;s Meals</h3>
                    <p>Click any meal to log or unlog it from your daily total</p>
                  </div>
                  <span className="md-count-pill">{loggedMeals.length} of {meals.length} logged</span>
                </div>

                <div className="md-meals-list">
                  {filteredMeals.map((meal) => (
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
                          <span>&bull; {meal.tag}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`md-meal-toggle ${meal.logged ? "is-logged" : ""}`}
                        onClick={() => toggleMealLogged(meal.id)}
                      >
                        {meal.logged ? (
                          <>
                            <Icon name="check" size={14} color="#ffffff" /> Logged
                          </>
                        ) : (
                          "+ Log Meal"
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Consistency Chart */}
              <div className="md-panel">
                <div className="md-panel-header">
                  <div>
                    <h3>Weekly Consistency</h3>
                    <p>Your daily nutrition goal completion this week</p>
                  </div>
                  <span className="md-kpi-badge md-badge-green">Avg 82%</span>
                </div>

                <div className="md-chart-bars">
                  {WEEKLY_DATA.map((d) => (
                    <div key={d.day} className="md-bar-col">
                      <div className="md-bar-pct">{d.pct}%</div>
                      <div className="md-bar-track">
                        <div
                          className="md-bar-fill"
                          style={{ height: `${d.pct}%` }}
                          title={`${d.day}: ${d.kcal} kcal (${d.pct}%)`}
                        />
                      </div>
                      <div className="md-bar-day">{d.day}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Nutrition Ring + Streak + Recommendations */}
            <div className="md-col-stack">
              {/* Today's Nutrition Breakdown */}
              <div className="md-panel">
                <div className="md-panel-header">
                  <div>
                    <h3>Today&apos;s Nutrition</h3>
                    <p>Macro balance based on logged meals</p>
                  </div>
                </div>

                <div className="md-ring-section">
                  <div className="md-ring-box">
                    <svg width="124" height="124" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" stroke="#e2e8f0" strokeWidth="9" fill="none" />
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
                      <span>of {kcalGoal} kcal</span>
                    </div>
                  </div>

                  <div className="md-macro-bars">
                    <div className="md-macro-row">
                      <div className="md-macro-head">
                        <span>Protein</span>
                        <strong>{totalProtein}g / {proteinGoal}g</strong>
                      </div>
                      <div className="md-macro-track">
                        <div className="md-macro-fill" style={{ width: `${proteinPct}%`, background: "#16a34a" }} />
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
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="md-panel">
                <div className="md-panel-header">
                  <div>
                    <h3>Achievements</h3>
                    <p>Keep going! You&apos;re doing great.</p>
                  </div>
                </div>
                <div className="md-achievements-grid">
                  <div className="md-ach-card">
                    <span className="md-ach-icon" style={{ background: "#ffedd5" }}>
                      <Icon name="trophy" size={18} />
                    </span>
                    <strong>12 Day Streak</strong>
                    <small>Unlocked</small>
                  </div>
                  <div className="md-ach-card">
                    <span className="md-ach-icon" style={{ background: "#e0f2fe" }}>
                      <Icon name="drop" size={18} />
                    </span>
                    <strong>Hydration Hero</strong>
                    <small>{waterCups >= 6 ? "Unlocked" : "In Progress"}</small>
                  </div>
                  <div className="md-ach-card">
                    <span className="md-ach-icon" style={{ background: "#dcfce7" }}>
                      <Icon name="leaf" size={18} color="#16a34a" />
                    </span>
                    <strong>Balanced Eater</strong>
                    <small>Unlocked</small>
                  </div>
                </div>
              </div>

              {/* Recommended Picks */}
              <div className="md-panel">
                <div className="md-panel-header">
                  <div>
                    <h3>Recommended For You</h3>
                    <p>Smart campus picks matching your goals</p>
                  </div>
                </div>
                <div className="md-rec-list">
                  {RECOMMENDED_FOODS.map((item) => (
                    <div key={item.id} className="md-rec-item">
                      <img src={item.img} alt={item.name} className="md-rec-img" />
                      <div className="md-rec-info">
                        <h5>{item.name}</h5>
                        <p>{item.kcal} kcal &bull; {item.protein}g Protein</p>
                      </div>
                      <button
                        type="button"
                        className="md-rec-add"
                        onClick={() => addRecommendedMeal(item)}
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
