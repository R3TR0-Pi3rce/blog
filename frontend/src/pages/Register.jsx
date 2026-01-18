import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setError(null);

    try {
      await register({ username, email, password });
      navigate("/login");
    } catch {
      setError("Registration failed. Email may already be in use.");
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
          Create an account
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "var(--muted)",
            marginBottom: "24px",
          }}
        >
          Join the community and start sharing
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
          Username
        </label>

        <input
          placeholder="Your public name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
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
          placeholder="Create a secure password"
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
          {submitting ? "Creating account..." : "Register"}
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "0.9rem",
            color: "var(--muted)",
          }}
        >
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--primary)" }}>
            Login
          </Link>
        </p>
      </form>

      {submitting && <Loader text="Creating your account..." />}
    </div>
  );
}
