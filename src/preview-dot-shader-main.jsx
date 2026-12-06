import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./i18n";
import PreviewDotShaderPage from "./PreviewDotShaderPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreviewDotShaderPage />
  </StrictMode>
);
