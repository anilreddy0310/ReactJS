const SortToggle = ({ sortOrder, toggleSort }) => (
  <button
    onClick={toggleSort}
    style={{
      backgroundColor: "white",
      color: "black",
      border: "1px solid #ccc",
      borderRadius: "5px",
      padding: "6px 12px",
      cursor: "pointer",
      margin: "10px",
    }}
  >
    Sort: {sortOrder === "asc" ? "A-Z" : "Z-A"}
  </button>
);

export default SortToggle;
