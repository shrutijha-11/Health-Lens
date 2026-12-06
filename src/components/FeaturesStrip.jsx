import { Icon } from "./Icons";
import { FEATURES } from "../data/dashboardData";

export function FeaturesStrip({ onOpenModal }) {
  return (
    <section id="explore" className="features-strip">
      <div className="container features-grid">
        {FEATURES.map((f) => (
          <button
            key={f.title}
            type="button"
            className="feature-card"
            style={{
              background: f.bg,
              "--feature-color": f.color,
              "--feature-border": f.border,
              "--feature-icon-bg": f.iconBg,
            }}
            onClick={() => onOpenModal({ type: "search" })}
          >
            <div className="feature-card-top">
              <div className="feature-icon" style={{ background: f.iconBg, color: f.color }}>
                <Icon name={f.icon} size={22} color={f.color} />
              </div>
              <span className="feature-badge">{f.badge}</span>
            </div>

            <div className="feature-text">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>

            <div className="feature-card-footer">
              <span className="feature-cta">{f.cta}</span>
              <span className="feature-arrow">
                <Icon name="arrow" size={14} />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
