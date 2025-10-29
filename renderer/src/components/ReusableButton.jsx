import React from "react";
import "./ReusableButton.css";

/**
 * Props:
 * - children: contenido del botón
 * - onClick: función click
 * - type: tipo de botón ("button", "submit", etc.)
 * - disabled: desactiva el botón
 * - variant: "primary" | "secondary" | "danger" (opcional)
 * - className: clases extra
 */
const ReusableButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  ...props
}) => {
  return (
    <button
      className={`reusable-btn reusable-btn-${variant} ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default ReusableButton;