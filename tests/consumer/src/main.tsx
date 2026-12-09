// Follows the usage in the root README.
import "@arbeidstilsynet/design-css";
import "@arbeidstilsynet/design-css/theme.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app.js";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
