
import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import "./ThemeButton.css";

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`theme-container ${theme}`}>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={
          theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
        }
        title={
          theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
        }
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </div>
  );
}

export default ThemeButton;
