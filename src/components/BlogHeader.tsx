import { Link } from "react-router-dom";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const BlogHeader = () => {
  return (
    <header className="border-b border-border bg-card sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">B</span>
          </div>
          <span className="font-serif text-xl font-bold text-foreground">BlogApp</span>
        </Link>
        <Link to="/posts/new">
          <Button size="sm" className="gap-2">
            <PenSquare className="w-4 h-4" />
            New Post
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default BlogHeader;
