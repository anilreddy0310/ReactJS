import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      onClick={toggleTheme}
      style={{
        cursor: "pointer",
        width: "60px",
        height: "30px",
        borderRadius: "30px",
        backgroundColor: isDark ? "#333" : "#ddd",
        position: "relative",
        transition: "background-color 0.3s ease",
        padding: "4px",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Sliding knob */}
      <div
        style={{
          height: "22px",
          width: "22px",
          borderRadius: "50%",
          backgroundColor: isDark ? "#f9d71c" : "#333",
          color: isDark ? "#000" : "#fff",
          position: "absolute",
          left: isDark ? "32px" : "4px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          transition: "left 0.3s ease, background-color 0.3s ease",
        }}
      >
        {isDark ? "🌞" : "🌙"}
      </div>
    </div>
  );
};

export default ThemeToggle;
