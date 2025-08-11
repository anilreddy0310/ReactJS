const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <input
      type="text"
      placeholder="Search by name or email"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        padding: "10px",
        marginBottom: "20px",
        width: "100%",
        maxWidth: "300px",
        borderRadius: "5px",
        border: "1px solid #ccc"
      }}
    />
  );
};

export default SearchBar;
