const Pagination = ({ currentPage, totalPages, onNext, onPrev }) => (
  <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "10px" }}>
    <button onClick={onPrev} disabled={currentPage === 1}>◀ Prev</button>
    <span>Page {currentPage} of {totalPages}</span>
    <button onClick={onNext} disabled={currentPage === totalPages}>Next ▶</button>
  </div>
);

export default Pagination;
