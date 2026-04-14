import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPost, deletePost, type Post } from "@/lib/api";
import BlogHeader from "@/components/BlogHeader";
import CategoryBadge from "@/components/CategoryBadge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Edit, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    getPost(id)
      .then(setPost)
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!id || !confirm("Are you sure you want to delete this post?")) return;
    setDeleting(true);
    try {
      await deletePost(id);
      toast.success("Post deleted");
      navigate("/");
    } catch {
      toast.error("Failed to delete post");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!post) return null;

  const date = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main className="container py-10 max-w-3xl">
        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All Posts
        </Link>

        <article>
          <div className="flex items-center gap-3 mb-4">
            <CategoryBadge category={post.category} />
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
              <Calendar className="w-3.5 h-3.5" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
              <User className="w-3.5 h-3.5" />
              <span>{post.author}</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-8 leading-tight">{post.title}</h1>

          <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed whitespace-pre-line mb-10">
            {post.content}
          </div>

          <div className="flex gap-3 pt-6 border-t border-border">
            <Link to={`/posts/${post.id}/edit`}>
              <Button variant="outline" size="sm" className="gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 text-destructive hover:text-destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
              Delete
            </Button>
          </div>
        </article>
      </main>
    </div>
  );
};

export default PostDetail;
