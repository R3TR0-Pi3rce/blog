import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PenSquare, Trash2, MessageCircle } from "lucide-react";

export default function PostCard({ post, onEdit, onDelete }) {
  const { user } = useAuth();
  const date = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Simple way to get a placeholder image from a seed
  const imageSeed = post.id.replace(/-/g, "").substring(0, 10);
  const imageUrl = `https://picsum.photos/seed/${imageSeed}/800/400`;

  return (
    <article className="postcard">
      <Link to={`/posts/${post.id}`} className="postcard-image-link">
        <img src={imageUrl} alt={post.title} className="postcard-image" />
      </Link>

      <div className="postcard-content">
        <header className="postcard-header">
          <Link to={`/users/${post.authorUsername}`} className="postcard-author">
            <div className="postcard-author-avatar">
              {post.authorUsername.charAt(0).toUpperCase()}
            </div>
            <span>{post.authorUsername}</span>
          </Link>
          <span className="postcard-date">· {date}</span>
        </header>

        <h2 className="postcard-title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        
        <div
          className="postcard-excerpt"
          dangerouslySetInnerHTML={{
            __html: post.content.substring(0, 200) + "...",
          }}
        />

        <footer className="postcard-footer">
          <Link to={`/posts/${post.id}#comments`} className="postcard-meta-link">
            <MessageCircle size={18} />
            <span>{post.commentCount || 0} comments</span>
          </Link>

          {user && user.username === post.authorUsername && (
            <div className="postcard-actions">
              <button onClick={() => onEdit(post)} className="icon-button">
                <PenSquare size={18} />
                <span>Edit</span>
              </button>
              <button
                onClick={() => onDelete(post.id)}
                className="icon-button danger"
              >
                <Trash2 size={18} />
                <span>Delete</span>
              </button>
            </div>
          )}
        </footer>
      </div>
    </article>
  );
}
