import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { getAppBasePath } from "./utils/assetUrl";
import "./styles/index.css";

const root = document.getElementById("root")!;
const base = getAppBasePath();
// Direct index.html requests address the same directory document.
if (location.pathname.endsWith("/index.html") && !document.querySelector('meta[content^="noindex"]')) {
  history.replaceState(history.state, "", location.pathname.slice(0, -10) + location.search + location.hash);
}

const app = (
  <StrictMode>
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app); // Vite dev server
