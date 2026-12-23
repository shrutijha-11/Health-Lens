import { useState } from "react";
import { BrandLogo, Icon } from "./Icons";
import foodLeftImg from "../../assets/images/login-food-left.png";
import foodRightImg from "../../assets/images/login-food-right.png";
import breakfastImg from "../../assets/images/breakfast.jpg";
import lunchImg from "../../assets/images/lunch.jpg";

const PHONE_TABS = [
  { label: "Meals", icon: "utensils", color: "#16a34a" },
  { label: "Track", icon: "drop", color: "#0ea5e9" },
  { label: "Recipes", icon: "list", color: "#16a34a" },
  { label: "Insights", icon: "trend", color: "#0d9488" },
];

const LOGIN_LEAVES = [
  { top: "6%", left: "3%", size: 28, rot: -24, type: "solid", anim: "leaf-anim-a", delay: "0s" },
  { top: "17%", left: "2%", size: 24, rot: 22, type: "outline", anim: "leaf-anim-b", delay: "0.7s" },
  { top: "33%", left: "1.5%", size: 26, rot: -30, type: "solid", anim: "leaf-anim-c", delay: "1.1s" },
  { top: "5%", left: "38%", size: 26, rot: 18, type: "outline", anim: "leaf-anim-b", delay: "0.4s" },
  { top: "10%", left: "46%", size: 28, rot: -18, type: "outline", anim: "leaf-anim-a", delay: "1.3s" },
  { top: "17%", left: "51%", size: 22, rot: 26, type: "solid", anim: "leaf-anim-c", delay: "0.5s" },
  { top: "66%", left: "45%", size: 28, rot: -20, type: "outline", anim: "leaf-anim-a", delay: "0.9s" },
  { bottom: "4%", right: "2%", size: 34, rot: 22, type: "solid", anim: "leaf-anim-b", delay: "0.6s" },
];

export function LoginPage({
  mode = "login",
  onModeChange,
  onLoginSuccess,
  onBackToDashboard,
  waterCups,
  onWaterIncrement,
}) {
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [phoneTab, setPhoneTab] = useState("Meals");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setStatusMsg("");
    setIsSubmitting(true);

    const displayName =
      name.trim() ||
      (email.trim() ? email.trim().split("@")[0].replace(/[._-]+/g, " ") : "Rana");

    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
        email: email.trim() || "rana@college.edu",
      });
    }, 520);
  };

  const handleGoogleLogin = () => {
    if (isSubmitting) return;
    setStatusMsg("");
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        name: "Rana",
        email: "rana@college.edu",
        provider: "google",
      });
    }, 450);
  };

  const handleForgotPassword = () => {
    const target = email.trim() || "yourname@college.edu";
    setStatusMsg(`Password reset link sent to ${target}`);
  };

  return (
    <div className="login-page">
      {/* Decorative soft organic blobs & floating leaves */}
      <div className="login-bg-blobs" aria-hidden="true">
        <div className="login-blob login-blob-1" />
        <div className="login-blob login-blob-2" />
        <div className="login-blob login-blob-3" />
      </div>

      <div className="flying-leaves-layer" aria-hidden="true">
        {LOGIN_LEAVES.map((leaf, i) => (
          <div
            key={i}
            className={`flying-leaf ${leaf.anim}`}
            style={{
              top: leaf.top,
              bottom: leaf.bottom,
              left: leaf.left,
              right: leaf.right,
              animationDelay: leaf.delay,
            }}
          >
            <svg
              width={leaf.size}
              height={leaf.size}
              viewBox="0 0 36 36"
              style={{ transform: `rotate(${leaf.rot}deg)` }}
            >
              {leaf.type === "solid" ? (
                <>
                  <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="#22c55e" />
                  <path d="M8 26 Q18 17 29 8" stroke="#bbf7d0" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="none" stroke="#22c55e" strokeWidth="1.8" />
                  <path d="M8 26 Q18 17 29 8" stroke="#22c55e" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                </>
              )}
            </svg>
          </div>
        ))}
      </div>

      {/* Top Header */}
      <header className="login-header">
        <div className="container login-header-inner">
          <button
            type="button"
            className="login-brand-btn"
            onClick={onBackToDashboard}
            title="Back to HealthLens Dashboard"
          >
            <div className="login-brand-row">
              <BrandLogo size={34} />
              <span>HealthLens</span>
            </div>
            <div className="login-brand-sub">NUTRITION &bull; WELLNESS &bull; A HEALTHIER YOU</div>
          </button>

          <div className="login-header-right">
            <span className="login-header-hint">
              {isSignup ? "Already have an account?" : "New here?"}
            </span>
            <button
              type="button"
              className="btn btn-outline login-header-cta"
              onClick={() => {
                setStatusMsg("");
                onModeChange(isSignup ? "login" : "signup");
              }}
            >
              {isSignup ? "Login" : "Create Account"} <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Content */}
      <main className="container login-main">
        {/* Left Showcase & Copy */}
        <section className="login-left">
          <div className="login-visual">
            {/* Crisp Unblurred Food Spread */}
            <img
              src={foodLeftImg}
              alt="Fresh chicken salad bowl with cherry tomatoes"
              className="login-food-left"
              draggable="false"
            />
            <img
              src={foodRightImg}
              alt="Green smoothie with avocado, broccoli and cherry tomatoes"
              className="login-food-right"
              draggable="false"
            />

            {/* Floating Metric Cards */}
            <div className="login-float-card login-float-calories">
              <div className="float-top">
                <div className="float-icon" style={{ background: "#ffedd5" }}>
                  <Icon name="flame" size={18} />
                </div>
                <div>
                  <div className="float-title">Calories</div>
                  <div className="float-value">1,250 kcal</div>
                  <div className="float-sub">of 2,000 kcal</div>
                </div>
              </div>
              <div className="float-progress">
                <div className="float-progress-fill" style={{ width: "62.5%", background: "#22c55e" }} />
              </div>
            </div>

            <div className="login-float-card login-float-protein">
              <div className="float-top">
                <div className="float-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                  <Icon name="leaf" size={18} />
                </div>
                <div>
                  <div className="float-title">Protein</div>
                  <div className="float-value">68g</div>
                  <div className="float-sub">of 100g</div>
                </div>
              </div>
              <div className="float-progress">
                <div className="float-progress-fill" style={{ width: "68%", background: "#22c55e" }} />
              </div>
            </div>

            <div
              className="login-float-card login-float-water"
              onClick={onWaterIncrement}
              title="Click to log +1 cup"
            >
              <div className="float-top">
                <div className="float-icon" style={{ background: "#e0f2fe" }}>
                  <Icon name="drop" size={18} />
                </div>
                <div>
                  <div className="float-title">Water</div>
                  <div className="float-value">{waterCups} / 8 cups</div>
                </div>
              </div>
              <div className="float-progress">
                <div
                  className="float-progress-fill"
                  style={{ width: `${(waterCups / 8) * 100}%`, background: "#0ea5e9" }}
                />
              </div>
            </div>

            <div className="login-float-card login-float-health">
              <div className="float-top">
                <div className="float-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                  <Icon name="trend" size={18} color="#16a34a" />
                </div>
                <div>
                  <div className="float-title">Health Score</div>
                  <div className="float-value">
                    92<span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#64748b" }}>/100</span>
                  </div>
                  <div className="float-sub">Great Progress!</div>
                </div>
              </div>
              <div className="float-progress">
                <div className="float-progress-fill" style={{ width: "92%", background: "#16a34a" }} />
              </div>
            </div>

            <div className="login-float-card login-float-streak">
              <div className="float-top" style={{ marginBottom: 0 }}>
                <div className="float-icon" style={{ background: "#ffedd5" }}>
                  <Icon name="trophy" size={18} />
                </div>
                <div>
                  <div className="float-title">Daily Streak</div>
                  <div className="float-value">12 Days</div>
                  <div className="float-sub">Keep it up!</div>
                </div>
              </div>
            </div>

            {/* Tilted iPhone Mockup */}
            <div className="login-phone-wrapper">
              <div className="phone-frame login-phone-frame">
                <div className="phone-screen login-phone-screen">
                  <div className="phone-statusbar">
                    <span>9:41</span>
                    <div className="phone-notch" />
                    <span>5G</span>
                  </div>

                  <div className="login-phone-brand">
                    <BrandLogo size={17} />
                    <span>HealthLens</span>
                  </div>

                  <div className="phone-greeting">
                    <h4>Hi, Rana! 👋</h4>
                    <p>Let&apos;s make healthier choices today.</p>
                  </div>

                  <div className="login-phone-nutrition">
                    <div className="login-phone-nutrition-head">
                      <span>Today&apos;s Nutrition</span>
                      <button type="button" onClick={onBackToDashboard}>
                        See Details &gt;
                      </button>
                    </div>

                    <div className="login-ring-wrap">
                      <svg width="96" height="96" viewBox="0 0 96 96">
                        <circle cx="48" cy="48" r="39" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                        <circle
                          cx="48"
                          cy="48"
                          r="39"
                          stroke="#22c55e"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray="245"
                          strokeDashoffset="92"
                          strokeLinecap="round"
                          transform="rotate(-90 48 48)"
                        />
                      </svg>
                      <div className="login-ring-center">
                        <strong>1,250</strong>
                        <span>of 2,000 kcal</span>
                      </div>
                    </div>

                    <div className="login-phone-macros">
                      <div className="login-macro-pill">
                        <span className="macro-dot" style={{ background: "#dcfce7", color: "#16a34a" }}>
                          <Icon name="leaf" size={10} />
                        </span>
                        <div>
                          <small>Protein</small>
                          <strong>68g</strong>
                        </div>
                      </div>
                      <div className="login-macro-pill">
                        <span className="macro-dot" style={{ background: "#e0f2fe", color: "#0284c7" }}>
                          <Icon name="drop" size={10} />
                        </span>
                        <div>
                          <small>Carbs</small>
                          <strong>180g</strong>
                        </div>
                      </div>
                      <div className="login-macro-pill">
                        <span className="macro-dot" style={{ background: "#ffedd5", color: "#ea580c" }}>
                          <Icon name="flame" size={10} />
                        </span>
                        <div>
                          <small>Fats</small>
                          <strong>32g</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="phone-quick-tabs">
                    {PHONE_TABS.map((tab) => (
                      <button
                        key={tab.label}
                        type="button"
                        className={`quick-tab ${phoneTab === tab.label ? "active" : ""}`}
                        onClick={() => {
                          setPhoneTab(tab.label);
                          if (tab.label === "Track") onWaterIncrement();
                        }}
                      >
                        <Icon name={tab.icon} size={13} color={tab.color} />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="phone-meals-header">
                    <span>{phoneTab === "Track" ? `Water: ${waterCups}/8 cups` : "Today's Meals"}</span>
                    <button type="button" onClick={onBackToDashboard}>See All &gt;</button>
                  </div>

                  <div className="meal-mini-item">
                    <img src={lunchImg} alt="Grilled Chicken Bowl" className="login-meal-thumb" />
                    <div className="meal-mini-info">
                      <h5>Grilled Chicken Bowl</h5>
                      <p>450 kcal &bull; High Protein</p>
                    </div>
                    <Icon name="chevron" size={14} color="#94a3b8" />
                  </div>

                  <div className="meal-mini-item" style={{ marginBottom: 0 }}>
                    <img src={breakfastImg} alt="Oatmeal & Fruits" className="login-meal-thumb" />
                    <div className="meal-mini-info">
                      <h5>Oatmeal &amp; Fruits</h5>
                      <p>320 kcal &bull; Balanced</p>
                    </div>
                    <Icon name="chevron" size={14} color="#94a3b8" />
                  </div>
                </div>
              </div>
            </div>

            <div className="login-handwritten-note">
              Better<br />Food<br />Brighter<br />Days ♡
            </div>
          </div>

          {/* Left Bottom Copy */}
          <div className="login-copy">
            <h1 className="login-headline">
              <span className="login-headline-dark">Your healthier</span>
              <span className="login-headline-accent">journey starts here.</span>
            </h1>
            <p className="login-subtitle">
              Smarter food choices. Better habits. A brighter, healthier you.
              HealthLens helps college students build a balanced lifestyle with personalized nutrition plans, tracking and expert guidance.
            </p>

            <div className="login-trust-row">
              <div className="login-trust-item">
                <span className="login-trust-icon">
                  <Icon name="apple-heart" size={18} color="#16a34a" />
                </span>
                <span>Personalized<br />Nutrition Plans</span>
              </div>
              <div className="login-trust-item">
                <span className="login-trust-icon">
                  <Icon name="chart" size={18} color="#16a34a" />
                </span>
                <span>Track Your<br />Progress</span>
              </div>
              <div className="login-trust-item">
                <span className="login-trust-icon">
                  <Icon name="heart" size={17} color="#16a34a" />
                </span>
                <span>Healthy Habits<br />For Life</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Auth Card */}
        <section className="login-right">
          <div className="login-card">
            <div className="login-card-header">
              <h2>
                {isSignup ? "Create Account" : "Welcome Back"}{" "}
                <span className="login-wave-emoji" aria-hidden="true">
                  {isSignup ? "🌱" : "👋"}
                </span>
              </h2>
              <p>
                {isSignup
                  ? "Start your personalized HealthLens journey."
                  : "Continue your HealthLens journey."}
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              {isSignup && (
                <div className="login-field login-field-enter">
                  <label htmlFor="login-name">Full Name</label>
                  <div className="login-input-wrap">
                    <span className="login-input-icon">
                      <Icon name="user" size={18} />
                    </span>
                    <input
                      id="login-name"
                      type="text"
                      placeholder="Rana Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="login-field">
                <label htmlFor="login-email">Email</label>
                <div className="login-input-wrap">
                  <span className="login-input-icon">
                    <Icon name="mail" size={18} />
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="yourname@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-password">Password</label>
                <div className="login-input-wrap">
                  <span className="login-input-icon">
                    <Icon name="lock" size={18} />
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <Icon name={showPassword ? "eye-off" : "eye"} size={18} />
                  </button>
                </div>
              </div>

              <div className="login-options-row">
                <label className="login-checkbox">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className="login-checkbox-box">
                    {rememberMe && <Icon name="check" size={12} color="#ffffff" />}
                  </span>
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  className="login-forgot-btn"
                  onClick={handleForgotPassword}
                >
                  Forgot Password?
                </button>
              </div>

              {statusMsg && <div className="login-status-toast">{statusMsg}</div>}

              <button
                type="submit"
                className={`btn btn-primary login-submit-btn ${isSubmitting ? "loading" : ""}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="login-spinner" aria-hidden="true" />
                    {isSignup ? "Creating Account..." : "Signing in..."}
                  </>
                ) : (
                  <>
                    {isSignup ? "Create Account" : "Login"} <Icon name="arrow" size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="login-divider">
              <span>OR</span>
            </div>

            <button
              type="button"
              className="login-google-btn"
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
            >
              <Icon name="google" size={20} />
              <span>{isSignup ? "Sign up with Google" : "Login with Google"}</span>
            </button>

            <div className="login-card-footer">
              <span>{isSignup ? "Already have an account?" : "Don't have an account?"}</span>
              <button
                type="button"
                className="login-switch-link"
                onClick={() => {
                  setStatusMsg("");
                  onModeChange(isSignup ? "login" : "signup");
                }}
              >
                {isSignup ? "Login" : "Create Account"} <Icon name="arrow" size={15} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
