import { useNavigate } from "react-router-dom";
import { createPost } from "@/lib/api";
import BlogHeader from "@/components/BlogHeader";
import PostForm from "@/components/PostForm";
import { toast } from "sonner";

const CreatePost = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main className="container py-10">
        <h1 className="text-3xl font-bold text-foreground mb-8">Create New Post</h1>
        <PostForm
          submitLabel="Publish Post"
          onSubmit={async (data) => {
            const post = await createPost(data);
            toast.success("Post created!");
            navigate(`/posts/${post.id}`);
          }}
        />
      </main>
    </div>
  );
};

export default CreatePost;
