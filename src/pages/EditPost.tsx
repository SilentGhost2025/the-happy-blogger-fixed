import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost, updatePost, type Post } from "@/lib/api";
import BlogHeader from "@/components/BlogHeader";
import PostForm from "@/components/PostForm";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const EditPost = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getPost(id)
      .then(setPost)
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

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

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main className="container py-10">
        <h1 className="text-3xl font-bold text-foreground mb-8">Edit Post</h1>
        <PostForm
          initialData={post}
          submitLabel="Update Post"
          onSubmit={async (data) => {
            await updatePost(post.id, data);
            toast.success("Post updated!");
            navigate(`/posts/${post.id}`);
          }}
        />
      </main>
    </div>
  );
};

export default EditPost;
