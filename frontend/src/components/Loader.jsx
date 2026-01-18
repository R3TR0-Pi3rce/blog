export default function Loader({ text = "Loading..." }) {
  return (
    <div
      className="loader-fade"
      style={{
        textAlign: "center",
        padding: "40px",
        color: "var(--muted)",
      }}
    >
      <div className="spinner" />
      <p style={{ marginTop: "12px" }}>{text}</p>
    </div>
  );
}
