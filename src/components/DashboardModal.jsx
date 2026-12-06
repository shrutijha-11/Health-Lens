import { Icon } from "./Icons";
import { FOODS } from "../data/dashboardData";

export function DashboardModal({ modal, searchQuery, onSearchChange, onClose }) {
  if (!modal) return null;

  const filteredFoods = FOODS.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {modal.type === "search" && (
          <div>
            <div className="eyebrow">NUTRITION EXPLORER</div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: 12 }}>
              Search Healthy Foods
            </h3>
            <input
              type="text"
              placeholder="Search oatmeal, chicken, salmon..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 12,
                border: "1.5px solid #cbd5e1",
                marginBottom: 14,
                fontFamily: "inherit",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filteredFoods.map((food) => (
                <div
                  key={food.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    background: "#f8fafc",
                    borderRadius: 12,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{food.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                      {food.tag} &bull; {food.protein} Protein
                    </div>
                  </div>
                  <strong style={{ color: "#16a34a" }}>{food.kcal} kcal</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === "category" && (
          <div>
            <div className="eyebrow">{modal.data.title} CATEGORY</div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: 8 }}>
              {modal.data.sub}
            </h3>
            <p style={{ color: "#475569", fontSize: "0.92rem", marginBottom: 16 }}>
              Recommended pick: <strong>{modal.data.sample}</strong>
            </p>
            <button className="btn btn-primary" style={{ width: "100%" }} onClick={onClose}>
              Add to Today&apos;s Plan
            </button>
          </div>
        )}

        {modal.type === "auth" && (
          <div>
            <div className="eyebrow">HEALTHLENS STUDENT PORTAL</div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: 8 }}>
              {modal.mode}
            </h3>
            <p style={{ color: "#475569", fontSize: "0.88rem", marginBottom: 16 }}>
              Enter your campus email to personalize your calorie, macro, and hydration targets.
            </p>
            <input
              type="email"
              placeholder="student@university.edu"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 12,
                border: "1.5px solid #cbd5e1",
                marginBottom: 12,
                fontFamily: "inherit",
              }}
            />
            <button className="btn btn-primary" style={{ width: "100%" }} onClick={onClose}>
              Continue <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
