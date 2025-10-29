import React from "react";
import "./Loader.css";

const Loader = ({ size = 38, color = "#e10600", text = "" }) => (
  <div className="loader-root">
    <div
      className="loader-spinner"
      style={{ width: size, height: size, borderTopColor: color }}
      aria-label="Cargando..."
    />
    {text && <div className="loader-text">{text}</div>}
  </div>
);

export default Loader;