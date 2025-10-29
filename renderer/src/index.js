import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/main.css";
import "./styles/variables.css";

// Entry point for the renderer process
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);