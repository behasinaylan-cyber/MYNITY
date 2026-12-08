
import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

export type Post = {
  id: number;
  author: string;
  username: string;
  avatar: string;
  date: string;
  description: string;
  category: "Texte" | "Image" | "Vidéo";
  likes: number;
  comments: number;
  collective?: string;
};

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <Card padding="none" className="post-card">
      <div className="post-card__header">
        <div className="post-card__identity">
          <div className="post-card__avatar">
            {post.avatar}
          </div>

          <div>
            <strong>{post.author}</strong>
            <p>@{post.username} · {post.date}</p>
          </div>
        </div>

        <button
          className="post-card__more"
          aria-label="Plus d'options"
          type="button"
          title="Options indisponibles en démonstration"
          disabled
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      {post.collective && (
        <div className="post-card__collective">
          <Badge variant="purple">
            Chaîne collective : {post.collective}
          </Badge>
        </div>
      )}

      <div className="post-card__content">
        <Badge>{post.category}</Badge>
        <p>{post.description}</p>
      </div>

      <div className="post-card__stats">
        <span>{post.likes + (liked ? 1 : 0)} J'aime</span>
        <span>{post.comments} commentaires</span>
      </div>

      <div className="post-card__actions">
        <button
          type="button"
          className={`post-card__action ${liked ? "is-active" : ""}`}
          onClick={() => setLiked((value) => !value)}
          aria-pressed={liked}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
          J'aime
        </button>

        <span className="post-card__action post-card__action--static">
          <MessageCircle size={18} />
          Commenter
        </span>

        <button
          type="button"
          className={`post-card__action ${saved ? "is-active" : ""}`}
          onClick={() => setSaved((value) => !value)}
          aria-pressed={saved}
        >
          <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
          {saved ? "Enregistré" : "Favori"}
        </button>
      </div>
    </Card>
  );
}
