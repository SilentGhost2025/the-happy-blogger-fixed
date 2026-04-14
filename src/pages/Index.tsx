import { useEffect, useState } from "react";
import { getPosts, type Post } from "@/lib/api";
import PostCard from "@/components/PostCard";
import BlogHeader from "@/components/BlogHeader";
import { Loader2 } from "lucide-react";

const Index = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main className="container py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-foreground mb-2">Blog</h1>
          <p className="text-muted-foreground text-lg">Thoughts, stories, and ideas.</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No posts yet. Create your first post!</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
