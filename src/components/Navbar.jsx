import { BrandLogo, Icon } from "./Icons";
import { NAV_ITEMS } from "../data/dashboardData";

export function Navbar({ activeNav, onSelectNav, onOpenModal }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand" onClick={() => onSelectNav("Home")}>
          <BrandLogo size={30} />
          <span>HealthLens</span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className={activeNav === item ? "active" : ""}
                onClick={() => onSelectNav(item)}
              >
                <span className="nav-dot" aria-hidden="true" />
                <span className="nav-label">{item}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="icon-btn"
            aria-label="Search nutrition"
            onClick={() => onOpenModal({ type: "search" })}
          >
            <Icon name="search" size={19} />
          </button>
          <button
            className="btn btn-outline"
            onClick={() => onOpenModal({ type: "auth", mode: "Login" })}
          >
            Login
          </button>
          <button
            className="btn btn-primary"
            onClick={() => onOpenModal({ type: "auth", mode: "Get Started" })}
          >
            Get Started <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
