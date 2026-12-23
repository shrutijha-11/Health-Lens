import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/dashboard.css";
import "./styles/login.css";
import "./styles/main-dashboard.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
