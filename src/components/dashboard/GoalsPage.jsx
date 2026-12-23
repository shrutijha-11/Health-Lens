import { useState } from "react";
import { Icon } from "../Icons";

export function GoalsPage({ goals, onUpdateGoals, meals, waterCups, showToast }) {
  const [formGoals, setFormGoals] = useState(goals);

  const loggedMeals = meals.filter((m) => m.logged);
  const totalKcal = loggedMeals.reduce((s, m) => s + m.kcal, 0);
  const totalProtein = loggedMeals.reduce((s, m) => s + m.protein, 0);

  const kcalPct = Math.min(100, Math.round((totalKcal / goals.calories) * 100));
  const proteinPct = Math.min(100, Math.round((totalProtein / goals.protein) * 100));
  const waterPct = Math.min(100, Math.round((waterCups / goals.water) * 100));
  const overallPct = Math.round((kcalPct + proteinPct + waterPct) / 3);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateGoals({
      primary: formGoals.primary,
      calories: Math.max(1200, Number(formGoals.calories) || 2000),
      protein: Math.max(40, Number(formGoals.protein) || 100),
      water: Math.max(4, Number(formGoals.water) || 8),
      exerciseDays: Math.max(1, Math.min(7, Number(formGoals.exerciseDays) || 5)),
    });
    showToast("Your health goals have been updated!");
  };

  return (
    <div className="md-col-stack">
      <div className="pg-header-card">
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>CUSTOM TARGETS &amp; HABITS</div>
          <h1 className="pg-header-title">
            Your <span>Health Goals</span>
          </h1>
          <p className="pg-header-sub">
            Stay focused and make consistent progress toward a healthier campus lifestyle.
          </p>
        </div>
        <div className="ef-score-ring" style={{ width: 64, height: 64, borderWidth: 3 }}>
          <strong style={{ fontSize: "1.05rem" }}>{overallPct}%</strong>
          <small>Overall</small>
        </div>
      </div>

      {/* Primary Goal + Update Form */}
      <div className="pr-grid-2">
        <div className="pg-glass-card">
          <div className="md-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span className="mp-slot-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                <Icon name="target" size={20} color="#16a34a" />
              </span>
              <div>
                <h3>{goals.primary}</h3>
                <p>Primary wellness focus</p>
              </div>
            </div>
            <span className="md-kpi-badge md-badge-green">Active</span>
          </div>

          <div className="gl-goal-cards" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 14 }}>
              <small>Daily Calories</small>
              <strong style={{ fontSize: "1.05rem" }}>{totalKcal} / {goals.calories} kcal</strong>
              <div className="md-kpi-bar" style={{ width: "100%", marginTop: 6 }}>
                <div className="md-kpi-fill" style={{ width: `${kcalPct}%`, background: "#f97316" }} />
              </div>
            </div>
            <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 14 }}>
              <small>Protein Target</small>
              <strong style={{ fontSize: "1.05rem" }}>{totalProtein}g / {goals.protein}g</strong>
              <div className="md-kpi-bar" style={{ width: "100%", marginTop: 6 }}>
                <div className="md-kpi-fill" style={{ width: `${proteinPct}%`, background: "#16a34a" }} />
              </div>
            </div>
            <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 14 }}>
              <small>Water Target</small>
              <strong style={{ fontSize: "1.05rem" }}>{waterCups} / {goals.water} cups</strong>
              <div className="md-kpi-bar" style={{ width: "100%", marginTop: 6 }}>
                <div className="md-kpi-fill" style={{ width: `${waterPct}%`, background: "#0ea5e9" }} />
              </div>
            </div>
            <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 14 }}>
              <small>Exercise Goal</small>
              <strong style={{ fontSize: "1.05rem" }}>4 / {goals.exerciseDays} days</strong>
              <div className="md-kpi-bar" style={{ width: "100%", marginTop: 6 }}>
                <div className="md-kpi-fill" style={{ width: "80%", background: "#0d9488" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Update Goals Form */}
        <div className="pg-glass-card">
          <div className="md-panel-header">
            <div>
              <h3>Update Your Goals</h3>
              <p>Customize your daily nutrition and activity targets</p>
            </div>
          </div>

          <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="gl-field">
              <label htmlFor="goal-primary">Primary Goal</label>
              <select
                id="goal-primary"
                value={formGoals.primary}
                onChange={(e) => setFormGoals((p) => ({ ...p, primary: e.target.value }))}
              >
                <option value="Healthy Lifestyle">Healthy Lifestyle</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Fat Loss">Fat Loss</option>
                <option value="Maintain Weight">Maintain Weight</option>
              </select>
            </div>

            <div className="gl-input-row">
              <div className="gl-field">
                <label htmlFor="goal-kcal">Daily Calories (kcal)</label>
                <input
                  id="goal-kcal"
                  type="number"
                  value={formGoals.calories}
                  onChange={(e) => setFormGoals((p) => ({ ...p, calories: e.target.value }))}
                />
              </div>
              <div className="gl-field">
                <label htmlFor="goal-protein">Protein Target (g)</label>
                <input
                  id="goal-protein"
                  type="number"
                  value={formGoals.protein}
                  onChange={(e) => setFormGoals((p) => ({ ...p, protein: e.target.value }))}
                />
              </div>
            </div>

            <div className="gl-input-row">
              <div className="gl-field">
                <label htmlFor="goal-water">Water Target (cups)</label>
                <input
                  id="goal-water"
                  type="number"
                  value={formGoals.water}
                  onChange={(e) => setFormGoals((p) => ({ ...p, water: e.target.value }))}
                />
              </div>
              <div className="gl-field">
                <label htmlFor="goal-exercise">Exercise Days / Week</label>
                <input
                  id="goal-exercise"
                  type="number"
                  min="1"
                  max="7"
                  value={formGoals.exerciseDays}
                  onChange={(e) => setFormGoals((p) => ({ ...p, exerciseDays: e.target.value }))}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-pill" style={{ marginTop: 4 }}>
              Update Goals <Icon name="arrow" size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
