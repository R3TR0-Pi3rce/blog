import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/postsApi";
import RichTextEditor from "../components/RichTextEditor";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await createPost({ title, content });
      navigate("/");
    } catch {
      setError("Failed to publish post. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 70px)",
        padding: "40px 16px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          background: "var(--card)",
          padding: "32px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ marginBottom: "6px" }}>✍️ Create a new post</h1>
        <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
          Share your thoughts, stories, or ideas with the community.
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
          Title
        </label>

        <input
          placeholder="Give your post a meaningful title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
          style={{ marginBottom: "20px" }}
        />

        <label
          style={{
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "6px",
            display: "block",
          }}
        >
          Content
        </label>

        <RichTextEditor
          content={content}
          onChange={setContent}
          disabled={submitting}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "24px",
          }}
        >
          <button type="submit" disabled={submitting}>
            {submitting ? "Publishing..." : "Publish"}
          </button>
        </div>
      </form>

      {submitting && <Loader text="Publishing your post..." />}
    </div>
  );
}
