export default function Loader({message}) {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <div className="loader"></div>
      <p style={{ color: "#555", fontSize: "16px", marginTop: "12px" }}>
        {message}
      </p>
    </div>
  );
}
