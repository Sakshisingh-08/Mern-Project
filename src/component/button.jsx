import React from "react";

const Button = ({ onClick, color = "black", text = "Button" }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded text-white m-2"
      style={{ backgroundColor: color }}
    >
      {text}
    </button>
  );
};

export default Button;