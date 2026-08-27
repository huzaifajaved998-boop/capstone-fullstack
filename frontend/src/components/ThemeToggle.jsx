import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        padding: "10px 16px",
        borderRadius: "25px",
        border: "1px solid var(--border)",
        background: "var(--bg)",
        color: "var(--text-h)",
        cursor: "pointer",
        fontSize: "15px",
        boxShadow: "var(--shadow)",
      }}
    >
      {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
    </button>
  );
}

export default ThemeToggle;