import { useState } from "react";
import { FlyingLeaves } from "./components/FlyingLeaves";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeaturesStrip } from "./components/FeaturesStrip";
import { HowItWorks } from "./components/HowItWorks";
import { CategoriesSection } from "./components/CategoriesSection";
import { CtaBanner } from "./components/CtaBanner";
import { DashboardModal } from "./components/DashboardModal";

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [phoneTab, setPhoneTab] = useState("Meals");
  const [activeStep, setActiveStep] = useState(1);
  const [waterCups, setWaterCups] = useState(6);
  const [modal, setModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleWaterIncrement = () => {
    setWaterCups((prev) => (prev >= 8 ? 6 : prev + 1));
  };

  return (
    <div className="page-shell">
      <FlyingLeaves />
      <Navbar activeNav={activeNav} onSelectNav={setActiveNav} onOpenModal={setModal} />
      <HeroSection
        waterCups={waterCups}
        onWaterIncrement={handleWaterIncrement}
        phoneTab={phoneTab}
        onPhoneTabChange={setPhoneTab}
        onOpenModal={setModal}
      />
      <FeaturesStrip onOpenModal={setModal} />
      <HowItWorks activeStep={activeStep} onSelectStep={setActiveStep} onOpenModal={setModal} />
      <CategoriesSection onOpenModal={setModal} />
      <CtaBanner onOpenModal={setModal} />
      <DashboardModal
        modal={modal}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClose={() => setModal(null)}
      />
    </div>
  );
}
