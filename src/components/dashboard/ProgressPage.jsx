import { useState } from "react";
import { Icon } from "../Icons";

const RANGE_DATA = {
  "1W": {
    avgKcal: 1740,
    avgProtein: 94,
    avgWater: 6.8,
    score: 88,
    bars: [
      { day: "Mon", kcal: 1680, pct: 84 },
      { day: "Tue", kcal: 1520, pct: 76 },
      { day: "Wed", kcal: 1840, pct: 92 },
      { day: "Thu", kcal: 1620, pct: 81 },
      { day: "Fri", kcal: 1790, pct: 89 },
      { day: "Sat", kcal: 1490, pct: 74 },
      { day: "Sun", kcal: 1880, pct: 94 },
    ],
  },
  "1M": {
    avgKcal: 1810,
    avgProtein: 96,
    avgWater: 7.1,
    score: 91,
    bars: [
      { day: "Wk 1", kcal: 1710, pct: 85 },
      { day: "Wk 2", kcal: 1780, pct: 89 },
      { day: "Wk 3", kcal: 1840, pct: 92 },
      { day: "Wk 4", kcal: 1910, pct: 95 },
    ],
  },
};

export function ProgressPage({ waterCups }) {
  const [range, setRange] = useState("1W");
  const data = RANGE_DATA[range];

  return (
    <div className="md-col-stack">
      <div className="pg-header-card">
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>NUTRITION &amp; FITNESS ANALYTICS</div>
          <h1 className="pg-header-title">
            Your <span>Progress</span>
          </h1>
          <p className="pg-header-sub">
            &ldquo;Progress is the sum of small efforts, repeated daily.&rdquo;
          </p>
        </div>
        <div className="pg-pill-row">
          {["1W", "1M"].map((r) => (
            <button
              key={r}
              type="button"
              className={`pg-pill ${range === r ? "active" : ""}`}
              onClick={() => setRange(r)}
            >
              {r === "1W" ? "This Week" : "This Month"}
            </button>
          ))}
        </div>
      </div>

      {/* Top 4 Progress KPIs */}
      <div className="md-kpi-grid">
        <div className="md-kpi-card">
          <div className="md-kpi-top">
            <div className="md-kpi-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
              <Icon name="heart" size={20} color="#16a34a" />
            </div>
            <span className="md-kpi-badge md-badge-green">+12%</span>
          </div>
          <div className="md-kpi-label">Health Score</div>
          <div className="md-kpi-value">{data.score} <span>/ 100</span></div>
          <div className="md-kpi-bar"><div className="md-kpi-fill" style={{ width: `${data.score}%`, background: "#16a34a" }} /></div>
        </div>

        <div className="md-kpi-card">
          <div className="md-kpi-top">
            <div className="md-kpi-icon" style={{ background: "#ffedd5", color: "#f97316" }}>
              <Icon name="flame" size={20} />
            </div>
            <span className="md-kpi-badge md-badge-orange">On Track</span>
          </div>
          <div className="md-kpi-label">Avg. Calories</div>
          <div className="md-kpi-value">{data.avgKcal} <span>kcal/day</span></div>
          <div className="md-kpi-bar"><div className="md-kpi-fill" style={{ width: "86%", background: "#f97316" }} /></div>
        </div>

        <div className="md-kpi-card">
          <div className="md-kpi-top">
            <div className="md-kpi-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
              <Icon name="leaf" size={20} color="#16a34a" />
            </div>
            <span className="md-kpi-badge md-badge-green">+15%</span>
          </div>
          <div className="md-kpi-label">Avg. Protein</div>
          <div className="md-kpi-value">{data.avgProtein}g <span>/ day</span></div>
          <div className="md-kpi-bar"><div className="md-kpi-fill" style={{ width: "94%", background: "#22c55e" }} /></div>
        </div>

        <div className="md-kpi-card">
          <div className="md-kpi-top">
            <div className="md-kpi-icon" style={{ background: "#e0f2fe", color: "#0ea5e9" }}>
              <Icon name="drop" size={20} />
            </div>
            <span className="md-kpi-badge md-badge-green">+10%</span>
          </div>
          <div className="md-kpi-label">Water Today</div>
          <div className="md-kpi-value">{waterCups} <span>/ 8 cups</span></div>
          <div className="md-kpi-bar"><div className="md-kpi-fill" style={{ width: `${(waterCups / 8) * 100}%`, background: "#0ea5e9" }} /></div>
        </div>
      </div>

      {/* Charts & Insights */}
      <div className="pr-grid-2">
        <div className="pg-glass-card">
          <div className="md-panel-header">
            <div>
              <h3>Calorie &amp; Goal Consistency</h3>
              <p>Daily target adherence ({range === "1W" ? "Last 7 days" : "Last 4 weeks"})</p>
            </div>
          </div>

          <div className="md-chart-bars" style={{ gridTemplateColumns: `repeat(${data.bars.length}, 1fr)` }}>
            {data.bars.map((b) => (
              <div key={b.day} className="md-bar-col">
                <div className="md-bar-pct">{b.pct}%</div>
                <div className="md-bar-track">
                  <div className="md-bar-fill" style={{ height: `${b.pct}%` }} title={`${b.day}: ${b.kcal} kcal`} />
                </div>
                <div className="md-bar-day">{b.day}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pg-glass-card">
          <div className="md-panel-header">
            <div>
              <h3>Weekly Nutrition Score</h3>
              <p>Breakdown across key wellness pillars</p>
            </div>
          </div>

          <div className="md-macro-bars">
            {[
              { label: "Balanced Diet", pct: 90, color: "#16a34a" },
              { label: "Protein Intake", pct: 84, color: "#22c55e" },
              { label: "Hydration", pct: 82, color: "#0ea5e9" },
              { label: "Low Added Sugar", pct: 88, color: "#0d9488" },
              { label: "Food Variety", pct: 80, color: "#f59e0b" },
            ].map((row) => (
              <div key={row.label} className="md-macro-row">
                <div className="md-macro-head">
                  <span>{row.label}</span>
                  <strong>{row.pct}%</strong>
                </div>
                <div className="md-macro-track">
                  <div className="md-macro-fill" style={{ width: `${row.pct}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Personalized Insights */}
      <div className="pg-glass-card">
        <div className="md-panel-header">
          <div>
            <h3>Personalized Insights</h3>
            <p>Actionable tips based on your recent logs</p>
          </div>
        </div>
        <div className="pr-grid-3">
          <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 16 }}>
            <strong style={{ fontSize: "0.9rem" }}>Protein Consistency Up 15%</strong>
            <p style={{ fontSize: "0.8rem", color: "#475569", lineHeight: 1.5 }}>
              Your breakfast &amp; lunch protein choices kept your afternoon energy steady.
            </p>
          </div>
          <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 16 }}>
            <strong style={{ fontSize: "0.9rem" }}>Hydration Reminder</strong>
            <p style={{ fontSize: "0.8rem", color: "#475569", lineHeight: 1.5 }}>
              Aim for 1–2 extra cups of water between classes to hit your 8-cup target daily.
            </p>
          </div>
          <div className="md-ach-card" style={{ alignItems: "flex-start", textAlign: "left", padding: 16 }}>
            <strong style={{ fontSize: "0.9rem" }}>Great Fiber Variety</strong>
            <p style={{ fontSize: "0.8rem", color: "#475569", lineHeight: 1.5 }}>
              Oats, berries, and leafy greens boosted your gut-friendly fiber intake this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
