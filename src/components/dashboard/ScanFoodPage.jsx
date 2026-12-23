import { useRef, useState } from "react";
import { Icon } from "../Icons";
import { EXPLORE_FOOD_CATALOG } from "../../data/appFoodsData";

const INITIAL_SCANS = [
  EXPLORE_FOOD_CATALOG[0], // Oatmeal Bowl with Berries (320 kcal)
  EXPLORE_FOOD_CATALOG[1], // Greek Yogurt & Chia Bowl (240 kcal)
  EXPLORE_FOOD_CATALOG[2], // Grilled Chicken Quinoa Bowl (450 kcal)
  EXPLORE_FOOD_CATALOG[7], // Roasted Almonds & Energy Bites (190 kcal)
];

export function ScanFoodPage({ onAddFood, showToast }) {
  const [flashOn, setFlashOn] = useState(false);
  const [autoDetect, setAutoDetect] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [showManualInput, setShowManualInput] = useState(false);
  const [barcodeInput, setBarcodeInput] = useState("8906123450015");
  const [scannedFood, setScannedFood] = useState(EXPLORE_FOOD_CATALOG[0]);
  const [recentScans, setRecentScans] = useState(INITIAL_SCANS);
  const fileInputRef = useRef(null);

  const runScanWithFood = (foodItem, label = "Scanned") => {
    if (isScanning) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScannedFood(foodItem);
      setRecentScans((prev) => {
        const filtered = prev.filter((item) => item.id !== foodItem.id);
        return [foodItem, ...filtered].slice(0, 4);
      });
      showToast(`${label}: ${foodItem.name} (${foodItem.kcal} kcal)`);
    }, 850);
  };

  const handleScanProduct = () => {
    const nextIndex =
      (EXPLORE_FOOD_CATALOG.findIndex((f) => f.id === scannedFood.id) + 1) %
      EXPLORE_FOOD_CATALOG.length;
    runScanWithFood(EXPLORE_FOOD_CATALOG[nextIndex], "Detected");
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;
    const sum = barcodeInput
      .trim()
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const picked = EXPLORE_FOOD_CATALOG[sum % EXPLORE_FOOD_CATALOG.length];
    setShowManualInput(false);
    runScanWithFood(picked, `Barcode ${barcodeInput.trim()}`);
  };

  const handleGalleryUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lower = file.name.toLowerCase();
    const matched =
      EXPLORE_FOOD_CATALOG.find((f) =>
        f.name
          .toLowerCase()
          .split(" ")
          .some((w) => w.length > 3 && lower.includes(w))
      ) || EXPLORE_FOOD_CATALOG[4];
    runScanWithFood(matched, "Analyzed image");
    e.target.value = "";
  };

  return (
    <div className="md-col-stack">
      {/* Header */}
      <div className="pg-header-card">
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>AI-POWERED BARCODE &amp; FOOD SCANNER</div>
          <h1 className="pg-header-title">
            Scan Your <span>Food</span>
          </h1>
          <p className="pg-header-sub">
            Scan a barcode or identify your food to get instant nutrition insights.
          </p>
        </div>
        <span className="md-count-pill">
          {isScanning ? "Scanning..." : "Camera Ready"}
        </span>
      </div>

      {/* Main 2-Column Scanner + Analysis */}
      <div className="md-content-grid">
        {/* Left: Viewfinder & Controls */}
        <div className="pg-glass-card sc-viewport-card">
          <div className={`sc-viewfinder ${flashOn ? "flash-on" : ""} ${isScanning ? "is-scanning" : ""}`}>
            <img
              src={scannedFood.img}
              alt={scannedFood.name}
              className="sc-viewfinder-bg"
            />
            <div className="sc-viewfinder-overlay" />

            {/* Top Controls */}
            <div className="sc-vf-top">
              <button
                type="button"
                className={`sc-vf-pill ${flashOn ? "active" : ""}`}
                onClick={() => setFlashOn((p) => !p)}
              >
                ⚡ Flash {flashOn ? "On" : "Off"}
              </button>
              <button
                type="button"
                className={`sc-vf-pill ${autoDetect ? "active" : ""}`}
                onClick={() => setAutoDetect((p) => !p)}
              >
                <Icon name="scanner" size={14} /> Auto Detect
              </button>
            </div>

            {/* Center Barcode Frame + Laser */}
            <div className="sc-reticle">
              <span className="sc-corner tl" />
              <span className="sc-corner tr" />
              <span className="sc-corner bl" />
              <span className="sc-corner br" />
              <div className="sc-laser-line" />
              <div className="sc-barcode-preview" aria-hidden="true">
                <div className="sc-bars">
                  <span /><span className="w2" /><span /><span className="w3" /><span /><span className="w2" /><span /><span className="w3" /><span /><span className="w2" /><span /><span />
                </div>
                <small>{barcodeInput || "8 906123 450015"}</small>
              </div>
            </div>

            <div className="sc-vf-bottom">
              <span className="sc-align-badge">
                {isScanning ? "Analyzing nutrition..." : "Align barcode within the frame"}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="sc-actions-row">
            <button
              type="button"
              className="btn btn-primary sc-scan-btn"
              onClick={handleScanProduct}
              disabled={isScanning}
            >
              <Icon name="scanner" size={18} color="#ffffff" />
              {isScanning ? "Scanning..." : "Scan Product"}
            </button>

            <button
              type="button"
              className="btn btn-outline sc-action-outline"
              onClick={() => setShowManualInput((p) => !p)}
            >
              Enter Barcode Manually
            </button>

            <button
              type="button"
              className="btn btn-outline sc-action-outline"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload from Gallery
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleGalleryUpload}
              style={{ display: "none" }}
            />
          </div>

          {showManualInput && (
            <form className="sc-manual-form" onSubmit={handleManualSubmit}>
              <input
                type="text"
                placeholder="Enter 8–13 digit barcode (e.g. 8906123450015)"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ borderRadius: 12, padding: "10px 18px" }}>
                Lookup
              </button>
            </form>
          )}
        </div>

        {/* Right: Instant Nutrition Analysis + Recent Scans */}
        <div className="md-col-stack">
          <div className="pg-glass-card">
            <div className="md-panel-header">
              <div>
                <h3>Instant Nutrition Analysis</h3>
                <p>{scannedFood.name} &bull; {scannedFood.serving}</p>
              </div>
              <div className="ef-score-ring">
                <strong>{scannedFood.score}</strong>
                <small>/100</small>
              </div>
            </div>

            <div className="sc-analysis-grid">
              <div className="sc-analysis-tile">
                <span className="md-kpi-icon" style={{ background: "#ffedd5", color: "#f97316", width: 38, height: 38 }}>
                  <Icon name="flame" size={18} />
                </span>
                <div>
                  <small>Calories</small>
                  <strong>{scannedFood.kcal} kcal</strong>
                </div>
              </div>

              <div className="sc-analysis-tile">
                <span className="md-kpi-icon" style={{ background: "#dcfce7", color: "#16a34a", width: 38, height: 38 }}>
                  <Icon name="leaf" size={18} color="#16a34a" />
                </span>
                <div>
                  <small>Protein</small>
                  <strong>{scannedFood.protein}g</strong>
                </div>
              </div>

              <div className="sc-analysis-tile">
                <span className="md-kpi-icon" style={{ background: "#e0f2fe", color: "#0ea5e9", width: 38, height: 38 }}>
                  <Icon name="list" size={18} color="#0ea5e9" />
                </span>
                <div>
                  <small>Carbs / Fats</small>
                  <strong>{scannedFood.carbs}g / {scannedFood.fats}g</strong>
                </div>
              </div>

              <div className="sc-analysis-tile">
                <span className="md-kpi-icon" style={{ background: "#dcfce7", color: "#16a34a", width: 38, height: 38 }}>
                  <Icon name="trend" size={18} color="#16a34a" />
                </span>
                <div>
                  <small>Category</small>
                  <strong>{scannedFood.tag}</strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%", borderRadius: 12, marginTop: 16 }}
              onClick={() => onAddFood(scannedFood)}
            >
              + Add {scannedFood.name} to Today&apos;s Meals
            </button>
          </div>

          <div className="pg-glass-card">
            <div className="md-panel-header">
              <div>
                <h3>Recent Scans</h3>
                <p>Tap any item to inspect or log</p>
              </div>
            </div>

            <div className="md-rec-list">
              {recentScans.map((item) => (
                <div
                  key={item.id}
                  className="md-rec-item sc-recent-row"
                  onClick={() => setScannedFood(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setScannedFood(item);
                  }}
                >
                  <img src={item.img} alt={item.name} className="md-rec-img" />
                  <div className="md-rec-info">
                    <h5>{item.name}</h5>
                    <p>{item.kcal} kcal &bull; {item.protein}g protein</p>
                  </div>
                  <div className="ef-score-ring" style={{ width: 38, height: 38 }}>
                    <strong style={{ fontSize: "0.78rem" }}>{item.score}</strong>
                    <small style={{ fontSize: "0.5rem" }}>/100</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
