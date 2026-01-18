import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setError(null);

    try {
      await login({ email, password });
      navigate("/");
    } catch {
      setError("Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "var(--card)",
          padding: "32px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "6px" }}>
          Welcome back
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "var(--muted)",
            marginBottom: "24px",
          }}
        >
          Log in to continue writing and reading
        </p>

        {error && (
          <div style={{ marginBottom: "16px" }}>
            <ErrorState message={error} />
          </div>
        )}

        <label
          style={{
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "6px",
            display: "block",
          }}
        >
          Email
        </label>

        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={submitting}
          style={{ marginBottom: "16px" }}
        />

        <label
          style={{
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "6px",
            display: "block",
          }}
        >
          Password
        </label>

        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={submitting}
          style={{ marginBottom: "20px" }}
        />

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "1rem",
          }}
        >
          {submitting ? "Logging in..." : "Login"}
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "0.9rem",
            color: "var(--muted)",
          }}
        >
          Don’t have an account?{" "}
          <Link to="/register" style={{ color: "var(--primary)" }}>
            Register
          </Link>
        </p>
      </form>

      {submitting && <Loader text="Signing you in..." />}
    </div>
  );
}
