export default function ErrorState({ message = "Something went wrong." }) {
  return (
    <div
      style={{
        background: "var(--card)",
        padding: "24px",
        borderRadius: "12px",
        color: "#b91c1c",
        textAlign: "center",
      }}
    >
      ❌ {message}
    </div>
  );
}
