import { BrandLogo, Icon } from "./Icons";
import { NAV_ITEMS } from "../data/dashboardData";

export function Navbar({ activeNav, onSelectNav, onOpenModal, onOpenAuth, onOpenMainDashboard, user, onLogout }) {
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
          {user ? (
            <>
              <button
                type="button"
                onClick={onOpenMainDashboard}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 12px 6px 6px",
                  borderRadius: 999,
                  background: "#f0fdf4",
                  border: "1px solid #bbf7d0",
                  fontSize: "0.86rem",
                  fontWeight: 700,
                  color: "#15803d",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
                title="Go to Main Dashboard"
              >
                <span className="phone-avatar" style={{ width: 26, height: 26, fontSize: "0.7rem" }}>
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span>Dashboard</span>
              </button>
              <button className="btn btn-outline" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-outline"
                onClick={() => onOpenAuth("login")}
              >
                Login
              </button>
              <button
                className="btn btn-primary"
                onClick={() => onOpenAuth("signup")}
              >
                Get Started <Icon name="arrow" size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
