import { Icon } from "./Icons";
import { STEPS } from "../data/dashboardData";

export function HowItWorks({ activeStep, onSelectStep, onOpenModal }) {
  const current = STEPS.find((s) => s.num === activeStep) || STEPS[0];

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">SIMPLE STEPS TO A HEALTHIER YOU</div>
            <h2 className="section-title">How HealthLens Works</h2>
          </div>
          <div className="steps-pill">
            <span className="steps-pill-dot" />
            Step {activeStep} of {STEPS.length} &bull; Click any step
          </div>
        </div>

        <div className="steps-grid">
          {STEPS.map((s, idx) => {
            const isActive = activeStep === s.num;
            return (
              <div
                key={s.num}
                className={`step-card ${isActive ? "active" : ""}`}
                onClick={() => onSelectStep(s.num)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectStep(s.num);
                  }
                }}
              >
                <span className="step-badge">{s.num}</span>
                <div className="step-icon">
                  <Icon name={s.icon} size={22} color={isActive ? "#ffffff" : "#16a34a"} />
                </div>
                <div className="step-body">
                  <span className="step-tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {idx < STEPS.length - 1 && (
                  <span className="step-connector">
                    <Icon name="chevron" size={20} />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="step-detail-bar">
          <div className="step-detail-left">
            <span className="step-detail-badge">Step {current.num}</span>
            <div>
              <strong>{current.title}:</strong> {current.detail}
            </div>
          </div>
          <button
            className="btn btn-primary"
            style={{ padding: "8px 16px", fontSize: "0.82rem", whiteSpace: "nowrap" }}
            onClick={() => onOpenModal({ type: "auth", mode: current.title })}
          >
            Try {current.title} <Icon name="arrow" size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
