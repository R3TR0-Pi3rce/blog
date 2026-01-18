import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPostById } from "../api/postsApi";
import { getComments, addComment } from "../api/commentsApi";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import PageFade from "../components/PageFade";

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);

    Promise.all([getPostById(id), getComments(id)])
      .then(([postRes, commentsRes]) => {
        setPost(postRes.data);
        setComments(commentsRes.data);
      })
      .catch(() => setError("Failed to load post."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    setError(null);

    try {
      await addComment(id, newComment);
      setNewComment("");

      const res = await getComments(id);
      setComments(res.data);
    } catch {
      setError("Failed to post comment.");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- GUARD STATES ---------- */
  if (loading) return <Loader text="Loading post..." />;
  if (error) return <ErrorState message={error} />;

  return (
    <PageFade>
      <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 16px" }}>
        <h1 style={{ marginBottom: "6px" }}>{post.title}</h1>

        {/* POST META */}
        <div
          style={{
            color: "var(--muted)",
            fontSize: "0.9rem",
            marginBottom: "20px",
          }}
        >
          By{" "}
          <Link
            to={`/users/${post.authorUsername}`}
            style={{
              color: "var(--primary)",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            {post.authorUsername}
          </Link>{" "}
          · {new Date(post.createdAt).toLocaleDateString()}
        </div>

        {/* POST CONTENT */}
        <div
          dangerouslySetInnerHTML={{ __html: post.content }}
          style={{ lineHeight: "1.8" }}
        />

        <hr style={{ margin: "40px 0" }} />

        {/* COMMENTS */}
        <h3 style={{ marginBottom: "16px" }}>💬 Comments</h3>

        {comments.length === 0 && (
          <p style={{ color: "var(--muted)" }}>No comments yet.</p>
        )}

        {comments.map((c) => (
          <div
            key={c.id}
            className="card"
            style={{
              background: "var(--card)",
              padding: "14px 16px",
              borderRadius: "8px",
              marginBottom: "12px",
            }}
          >
            <p style={{ marginBottom: "6px" }}>{c.content}</p>
            <small style={{ color: "var(--muted)" }}>
              <Link
                to={`/users/${c.authorUsername}`}
                style={{
                  color: "var(--primary)",
                  textDecoration: "none",
                  fontWeight: "500",
                }}
              >
                {c.authorUsername}
              </Link>{" "}
              · {new Date(c.createdAt).toLocaleString()}
            </small>
          </div>
        ))}

        {/* ADD COMMENT */}
        {user ? (
          <form onSubmit={handleSubmit} style={{ marginTop: "24px" }}>
            <textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
              disabled={submitting}
              style={{ width: "100%", padding: "10px" }}
            />

            <button
              type="submit"
              disabled={submitting}
              style={{ marginTop: "10px" }}
            >
              {submitting ? "Posting..." : "Post Comment"}
            </button>
          </form>
        ) : (
          <p style={{ marginTop: "20px", color: "var(--muted)" }}>
            Login to join the discussion.
          </p>
        )}
      </div>
    </PageFade>
  );
}
