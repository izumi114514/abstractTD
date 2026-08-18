import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../Art Materials/environment/environment.css";
import "../Art Materials/Friend Units/friend-units.css";
import "../Art Materials/enemy/enemy.css";
import "../Art Materials/effects/effects.css";
import "../app/globals.css";
import "./desktop.css";
import { Game } from "../app/Game";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Desktop root element was not found.");
}

createRoot(root).render(
  <StrictMode>
    <Game />
  </StrictMode>,
);
