import { Icon } from "./Icons";

export function CtaBanner({ onOpenModal }) {
  return (
    <section id="about" className="cta-banner-wrap">
      <div className="container">
        <div className="cta-banner">
          <div className="flying-leaves-layer" aria-hidden="true">
            <div className="flying-leaf leaf-anim-a" style={{ top: "14%", left: "48%" }}>
              <svg width="26" height="26" viewBox="0 0 36 36">
                <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="#15803d" opacity="0.65" />
              </svg>
            </div>
            <div className="flying-leaf leaf-anim-b" style={{ bottom: "14%", left: "52%", animationDelay: "0.7s" }}>
              <svg width="22" height="22" viewBox="0 0 36 36">
                <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="none" stroke="#bbf7d0" strokeWidth="1.8" />
              </svg>
            </div>
            <div className="flying-leaf leaf-anim-c" style={{ top: "16%", right: "24%", animationDelay: "1.1s" }}>
              <svg width="28" height="28" viewBox="0 0 36 36">
                <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="#166534" opacity="0.55" />
              </svg>
            </div>
            <div className="flying-leaf leaf-anim-a" style={{ bottom: "18%", right: "4%", animationDelay: "0.4s" }}>
              <svg width="24" height="24" viewBox="0 0 36 36">
                <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="none" stroke="#dcfce7" strokeWidth="1.8" />
              </svg>
            </div>
          </div>

          <div className="cta-banner-content">
            <div className="eyebrow">BETTER FOOD &bull; BETTER HABITS &bull; A HEALTHIER YOU</div>
            <h2>Your health starts with your next meal.</h2>
            <p>Join thousands of college students making smarter food choices with HealthLens.</p>
          </div>

          <button
            className="btn btn-white"
            onClick={() => onOpenModal({ type: "auth", mode: "Get Started Free" })}
          >
            Get Started Free <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
