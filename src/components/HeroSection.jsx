import { BrandLogo, Icon } from "./Icons";

const PHONE_TABS = [
  { label: "Meals", icon: "utensils", color: "#16a34a" },
  { label: "Water", icon: "drop", color: "#0ea5e9" },
  { label: "Progress", icon: "chart", color: "#0d9488" },
  { label: "Insights", icon: "leaf", color: "#22c55e" },
];

export function HeroSection({
  waterCups,
  onWaterIncrement,
  phoneTab,
  onPhoneTabChange,
  onOpenModal,
  onOpenAuth,
  user,
}) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        {/* Left Copy */}
        <div>
          <div className="eyebrow">HEALTHY STUDENTS &bull; BRIGHTER TOMORROWS</div>
          <h1 className="hero-title">
            <span className="hero-title-eat">Eat Smart.</span>
            <span className="accent">Live Healthy.</span>
          </h1>
          <p className="hero-subtitle">
            HealthLens helps college students make smarter food and nutrition choices with personalized meal plans, nutrition tracking and expert guidance — all in one place.
          </p>

          <div className="hero-ctas">
            <button
              className="btn btn-primary btn-pill"
              onClick={() => (user ? onOpenModal({ type: "search" }) : onOpenAuth("signup"))}
            >
              Start Your Health Journey <Icon name="arrow" size={18} />
            </button>
            <a href="#how-it-works" className="btn btn-pill-outline">
              <Icon name="play" size={20} /> Explore HealthLens
            </a>
          </div>

          <div className="trust-row">
            <div className="trust-item">
              <span className="trust-icon"><Icon name="cap" size={18} /></span>
              <span>Made for<br />College Students</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><Icon name="leaf" size={18} /></span>
              <span>Science Backed<br />Nutrition Plans</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><Icon name="users" size={18} /></span>
              <span>Join 50K+<br />Healthy Students</span>
            </div>
          </div>
        </div>

        {/* Right Visual Composition */}
        <div className="hero-visual">
          {/* Floating Metric Cards */}
          <div className="float-card float-calories">
            <div className="float-top">
              <div className="float-icon" style={{ background: "#ffedd5" }}>
                <Icon name="flame" size={18} />
              </div>
              <div>
                <div className="float-title">Calories</div>
                <div className="float-value">1,250 kcal</div>
                <div className="float-sub">Goal: 2,000 kcal</div>
              </div>
            </div>
            <div className="float-progress">
              <div className="float-progress-fill" style={{ width: "62.5%", background: "#f97316" }} />
            </div>
          </div>

          <div className="float-card float-protein">
            <div className="float-top">
              <div className="float-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                <Icon name="leaf" size={18} />
              </div>
              <div>
                <div className="float-title">Protein</div>
                <div className="float-value">68g</div>
                <div className="float-sub">Goal: 100g</div>
              </div>
            </div>
            <div className="float-progress">
              <div className="float-progress-fill" style={{ width: "68%", background: "#22c55e" }} />
            </div>
          </div>

          <div className="float-card float-health">
            <div className="float-top">
              <div className="float-icon" style={{ background: "#dcfce7" }}>
                <Icon name="heart" size={18} color="#22c55e" />
              </div>
              <div>
                <div className="float-title">Health Score</div>
                <div className="float-value">
                  92<span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#64748b" }}>/100</span>
                </div>
                <div className="float-sub">Great Progress! 🎉</div>
              </div>
            </div>
            <div className="float-progress">
              <div className="float-progress-fill" style={{ width: "92%", background: "#16a34a" }} />
            </div>
          </div>

          <div className="float-card float-hydration" onClick={onWaterIncrement} title="Click to log +1 cup">
            <div className="float-top">
              <div className="float-icon" style={{ background: "#e0f2fe" }}>
                <Icon name="drop" size={18} />
              </div>
              <div>
                <div className="float-title">Hydration</div>
                <div className="float-value">{waterCups} / 8 cups</div>
                <div className="float-sub">Keep it up! (Click +1)</div>
              </div>
            </div>
            <div className="float-progress">
              <div
                className="float-progress-fill"
                style={{ width: `${(waterCups / 8) * 100}%`, background: "#0ea5e9" }}
              />
            </div>
          </div>

          {/* Interactive iPhone Mockup */}
          <div className="phone-wrapper">
            <div className="phone-frame">
              <div className="phone-screen">
                <div className="phone-statusbar">
                  <span>9:41</span>
                  <div className="phone-notch" />
                  <span>5G</span>
                </div>

                <div className="phone-app-header">
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: "0.85rem" }}>
                    <BrandLogo size={18} /> HealthLens
                  </div>
                  <div className="phone-avatar">R</div>
                </div>

                <div className="phone-greeting">
                  <h4>Good Morning, Rana! 👋</h4>
                  <p>Small steps. Big changes.</p>
                </div>

                <div className="nutrition-card">
                  <div className="nutrition-card-title">Today&apos;s Nutrition</div>
                  <div className="nutrition-card-body">
                    <div className="ring-box">
                      <svg width="74" height="74" viewBox="0 0 74 74">
                        <circle cx="37" cy="37" r="30" stroke="rgba(255,255,255,0.22)" strokeWidth="6" fill="none" />
                        <circle
                          cx="37"
                          cy="37"
                          r="30"
                          stroke="#bbf7d0"
                          strokeWidth="6"
                          fill="none"
                          strokeDasharray="188.5"
                          strokeDashoffset="70"
                          strokeLinecap="round"
                          transform="rotate(-90 37 37)"
                        />
                      </svg>
                      <div className="ring-center">
                        <strong>1,250</strong>
                        <span>of 2,000 kcal</span>
                      </div>
                    </div>

                    <div className="macro-list">
                      <div className="macro-row">
                        <div className="macro-label"><span>Protein</span><span>68g / 100g</span></div>
                        <div className="macro-bar"><div className="macro-fill" style={{ width: "68%" }} /></div>
                      </div>
                      <div className="macro-row">
                        <div className="macro-label"><span>Carbs</span><span>180g / 250g</span></div>
                        <div className="macro-bar"><div className="macro-fill" style={{ width: "72%" }} /></div>
                      </div>
                      <div className="macro-row">
                        <div className="macro-label"><span>Fats</span><span>32g / 70g</span></div>
                        <div className="macro-bar"><div className="macro-fill" style={{ width: "46%" }} /></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="phone-quick-tabs">
                  {PHONE_TABS.map((tab) => (
                    <button
                      key={tab.label}
                      className={`quick-tab ${phoneTab === tab.label ? "active" : ""}`}
                      onClick={() => {
                        onPhoneTabChange(tab.label);
                        if (tab.label === "Water") onWaterIncrement();
                      }}
                    >
                      <Icon name={tab.icon} size={14} color={tab.color} />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>

                <div className="phone-meals-header">
                  <span>{phoneTab === "Water" ? `Hydration: ${waterCups}/8 cups` : "Today's Meals"}</span>
                  <button onClick={() => onOpenModal({ type: "search" })}>See All</button>
                </div>

                <div className="meal-mini-item">
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem" }}>🥣</div>
                  <div className="meal-mini-info">
                    <h5>Oatmeal Bowl</h5>
                    <p>320 kcal &bull; High Protein</p>
                  </div>
                  <Icon name="chevron" size={14} color="#94a3b8" />
                </div>

                <div className="meal-mini-item" style={{ marginBottom: 0 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem" }}>🥗</div>
                  <div className="meal-mini-info">
                    <h5>Grilled Chicken Salad</h5>
                    <p>450 kcal &bull; Balanced</p>
                  </div>
                  <Icon name="chevron" size={14} color="#94a3b8" />
                </div>
              </div>
            </div>
          </div>

          <div className="handwritten-note">
            Good Food<br />Brighter Days ♡
          </div>
        </div>
      </div>
    </section>
  );
}
