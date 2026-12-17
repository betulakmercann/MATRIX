import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/globals.css";
import "./styles/matrix.css";

const root = document.getElementById("root");
if (!root) throw new Error("Kök eleman bulunamadı.");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
