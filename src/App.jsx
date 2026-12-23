import { useEffect, useState } from "react";
import { FlyingLeaves } from "./components/FlyingLeaves";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeaturesStrip } from "./components/FeaturesStrip";
import { HowItWorks } from "./components/HowItWorks";
import { CategoriesSection } from "./components/CategoriesSection";
import { CtaBanner } from "./components/CtaBanner";
import { DashboardModal } from "./components/DashboardModal";
import { LoginPage } from "./components/LoginPage";
import { MainDashboard } from "./components/MainDashboard";
import { NAV_ITEMS } from "./data/dashboardData";

function getInitialAuthFromHash() {
  const hash = window.location.hash.toLowerCase();
  if (hash === "#login") return { view: "login", mode: "login" };
  if (hash === "#signup") return { view: "login", mode: "signup" };
  if (hash === "#dashboard") return { view: "main-dashboard", mode: "login" };
  return { view: "dashboard", mode: "login" };
}

export default function App() {
  const initial = getInitialAuthFromHash();
  const [currentView, setCurrentView] = useState(initial.view);
  const [authMode, setAuthMode] = useState(initial.mode);
  const [user, setUser] = useState(null);
  const [activeNav, setActiveNav] = useState("Home");
  const [phoneTab, setPhoneTab] = useState("Meals");
  const [activeStep, setActiveStep] = useState(1);
  const [waterCups, setWaterCups] = useState(6);
  const [modal, setModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialAuthFromHash();
      setCurrentView(next.view);
      if (next.view === "login") setAuthMode(next.mode);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (currentView !== "dashboard") return;

    const sections = NAV_ITEMS.map((item) => ({
      label: item,
      id: item.toLowerCase().replace(/\s+/g, "-"),
    }));

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 40) {
        setActiveNav((prev) => (prev === "Home" ? prev : "Home"));
        return;
      }

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

      const measured = sections
        .map(({ label, id }) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { label, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      if (measured.length === 0) return;

      if (atBottom) {
        const last = measured[measured.length - 1].label;
        setActiveNav((prev) => (prev === last ? prev : last));
        return;
      }

      const triggerOffset = 150;
      let current = measured[0].label;
      for (const section of measured) {
        if (section.top <= triggerOffset) {
          current = section.label;
        }
      }

      setActiveNav((prev) => (prev === current ? prev : current));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentView]);

  const handleWaterIncrement = () => {
    setWaterCups((prev) => (prev >= 8 ? 6 : prev + 1));
  };

  const handleWaterDecrement = () => {
    setWaterCups((prev) => (prev <= 0 ? 0 : prev - 1));
  };

  const handleOpenAuth = (mode = "login") => {
    setModal(null);
    setAuthMode(mode);
    setCurrentView("login");
    window.history.pushState(null, "", mode === "signup" ? "#signup" : "#login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToDashboard = () => {
    setCurrentView("dashboard");
    if (window.location.hash === "#login" || window.location.hash === "#signup" || window.location.hash === "#dashboard") {
      window.history.pushState(null, "", "#home");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenMainDashboard = () => {
    setCurrentView("main-dashboard");
    window.history.pushState(null, "", "#dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setCurrentView("main-dashboard");
    window.history.pushState(null, "", "#dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    setUser(null);
    handleOpenAuth("login");
  };

  if (currentView === "main-dashboard") {
    return (
      <>
        <MainDashboard
          user={user}
          waterCups={waterCups}
          onWaterIncrement={handleWaterIncrement}
          onWaterDecrement={handleWaterDecrement}
          onLogout={handleLogout}
          onGoLanding={handleBackToDashboard}
          onOpenModal={setModal}
        />
        <DashboardModal
          modal={modal}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClose={() => setModal(null)}
        />
      </>
    );
  }

  if (currentView === "login") {
    return (
      <LoginPage
        mode={authMode}
        onModeChange={(nextMode) => {
          setAuthMode(nextMode);
          window.history.replaceState(null, "", nextMode === "signup" ? "#signup" : "#login");
        }}
        onLoginSuccess={handleLoginSuccess}
        onBackToDashboard={handleBackToDashboard}
        waterCups={waterCups}
        onWaterIncrement={handleWaterIncrement}
      />
    );
  }

  return (
    <div className="page-shell">
      <FlyingLeaves />
      <Navbar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onOpenModal={setModal}
        onOpenAuth={handleOpenAuth}
        onOpenMainDashboard={handleOpenMainDashboard}
        user={user}
        onLogout={handleLogout}
      />
      <HeroSection
        waterCups={waterCups}
        onWaterIncrement={handleWaterIncrement}
        phoneTab={phoneTab}
        onPhoneTabChange={setPhoneTab}
        onOpenModal={setModal}
        onOpenAuth={handleOpenAuth}
        user={user}
      />
      <FeaturesStrip onOpenModal={setModal} />
      <HowItWorks activeStep={activeStep} onSelectStep={setActiveStep} onOpenModal={setModal} />
      <CategoriesSection onOpenModal={setModal} />
      <CtaBanner onOpenAuth={handleOpenAuth} />
      <DashboardModal
        modal={modal}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClose={() => setModal(null)}
      />
    </div>
  );
}
