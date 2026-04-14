import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";
import type { Post } from "@/lib/api";
import CategoryBadge from "./CategoryBadge";

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  const date = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const excerpt = post.content.replace(/[#*`\n]/g, " ").slice(0, 150) + "...";

  return (
    <Link to={`/posts/${post.id}`} className="group block">
      <article className="rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5">
        <div className="flex items-center gap-3 mb-3">
          <CategoryBadge category={post.category} />
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <Calendar className="w-3.5 h-3.5" />
            <span>{date}</span>
          </div>
        </div>
        <h2 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {post.title}
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{excerpt}</p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="w-3.5 h-3.5" />
          <span>{post.author}</span>
        </div>
      </article>
    </Link>
  );
};

export default PostCard;
