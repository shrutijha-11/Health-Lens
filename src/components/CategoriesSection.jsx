import { Icon } from "./Icons";
import { CATEGORIES } from "../data/dashboardData";

export function CategoriesSection({ onOpenModal }) {
  return (
    <section id="nutrition" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">EXPLORE HEALTHY OPTIONS</div>
            <h2 className="section-title">Popular Nutrition Categories</h2>
          </div>
          <button
            className="btn"
            style={{ background: "transparent", color: "#15803d", padding: "6px 0" }}
            onClick={() => onOpenModal({ type: "search" })}
          >
            View All Categories <Icon name="arrow" size={16} />
          </button>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="category-card"
              onClick={() => onOpenModal({ type: "category", data: cat })}
            >
              <div className="category-art">
                <img src={cat.img} alt={cat.title} />
                <span className="category-tag">{cat.tag}</span>
              </div>
              <div className="category-footer">
                <div>
                  <h4>{cat.title}</h4>
                  <p>{cat.sub}</p>
                </div>
                <span className="circle-arrow">
                  <Icon name="arrow" size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
