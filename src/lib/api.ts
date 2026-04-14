import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  createdAt: string;
  updatedAt?: string;
}

export type PostInput = Omit<Post, "id" | "createdAt" | "updatedAt">;

const api = axios.create({ baseURL: API_URL });

// Mock data for when backend is not available
const mockPosts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Spring Boot and MongoDB",
    content: `Spring Boot makes it easy to create stand-alone, production-grade Spring based Applications. Combined with MongoDB, you get a powerful, flexible backend stack.\n\n## Why Spring Boot?\n\nSpring Boot simplifies the development process by providing defaults for code and annotation configuration. It eliminates the need for complex XML configuration and helps you get started quickly.\n\n## MongoDB Integration\n\nMongoDB is a document-oriented NoSQL database that stores data in flexible, JSON-like documents. Spring Data MongoDB provides a familiar and consistent Spring-based programming model for MongoDB.\n\n## Setting Up\n\n1. Create a new Spring Boot project with Spring Initializr\n2. Add Spring Data MongoDB dependency\n3. Configure your MongoDB connection string\n4. Create your models and repositories\n\nThe combination of Spring Boot and MongoDB allows you to build scalable, modern web applications with ease.`,
    author: "Jane Developer",
    category: "Technology",
    createdAt: "2025-04-01T10:00:00Z",
  },
  {
    id: "2",
    title: "Building Modern UIs with React and Tailwind CSS",
    content: `React combined with Tailwind CSS provides a powerful toolkit for building beautiful, responsive user interfaces.\n\n## Component-Driven Development\n\nReact's component architecture lets you break your UI into reusable pieces. Each component manages its own state and renders efficiently when data changes.\n\n## Utility-First CSS\n\nTailwind CSS takes a different approach to styling. Instead of writing custom CSS, you compose designs using utility classes directly in your markup. This leads to faster development and more consistent designs.\n\n## Best Practices\n\n- Keep components small and focused\n- Use semantic tokens for colors\n- Leverage Tailwind's responsive utilities\n- Extract common patterns into custom components`,
    author: "Alex Frontend",
    category: "Technology",
    createdAt: "2025-03-28T14:30:00Z",
  },
  {
    id: "3",
    title: "Docker Compose for Full-Stack Development",
    content: `Docker Compose simplifies running multi-container applications. With a single YAML file, you can define your entire development environment.\n\n## Benefits\n\n- Consistent environments across team members\n- Easy onboarding for new developers\n- Isolated services that mirror production\n- Simple command to start everything: docker-compose up\n\n## Our Blog App Setup\n\nOur docker-compose.yml defines three services:\n1. **Frontend** - React app served via nginx\n2. **Backend** - Spring Boot API\n3. **MongoDB** - Database`,
    author: "Sam DevOps",
    category: "Technology",
    createdAt: "2025-03-25T09:15:00Z",
  },
  {
    id: "4",
    title: "Exploring the Mountains of Patagonia",
    content: `Patagonia is a region at the southern end of South America, shared by Argentina and Chile. It's one of the most stunning and remote landscapes on Earth.\n\n## The Torres del Paine\n\nThe iconic granite towers of Torres del Paine National Park are a must-see. The W Trek is a popular multi-day hiking route that takes you past glaciers, lakes, and dramatic peaks.\n\n## Best Time to Visit\n\nThe best time to visit is during the Southern Hemisphere summer (December to February), when temperatures are milder and days are long.`,
    author: "Maria Explorer",
    category: "Travel",
    createdAt: "2025-03-20T16:45:00Z",
  },
  {
    id: "5",
    title: "The Art of Sourdough Bread",
    content: `Making sourdough bread at home is both a science and an art. It requires patience, practice, and a good understanding of fermentation.\n\n## Creating Your Starter\n\nA sourdough starter is a mixture of flour and water that captures wild yeast from the environment. It takes about 7-10 days to develop a mature starter.\n\n## The Process\n\n1. Mix flour, water, salt, and starter\n2. Stretch and fold every 30 minutes for 2 hours\n3. Bulk ferment for 4-6 hours\n4. Shape and cold proof overnight\n5. Bake in a Dutch oven at 450°F`,
    author: "Chef Baker",
    category: "Food",
    createdAt: "2025-03-15T11:20:00Z",
  },
];

let localPosts = [...mockPosts];

const useMock = () => {
  return !import.meta.env.VITE_API_URL;
};

export const getPosts = async (): Promise<Post[]> => {
  if (useMock()) return [...localPosts];
  const { data } = await api.get<Post[]>("/posts");
  return data;
};

export const getPost = async (id: string): Promise<Post> => {
  if (useMock()) {
    const post = localPosts.find((p) => p.id === id);
    if (!post) throw new Error("Post not found");
    return post;
  }
  const { data } = await api.get<Post>(`/posts/${id}`);
  return data;
};

export const createPost = async (post: PostInput): Promise<Post> => {
  if (useMock()) {
    const newPost: Post = {
      ...post,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    };
    localPosts.unshift(newPost);
    return newPost;
  }
  const { data } = await api.post<Post>("/posts", post);
  return data;
};

export const updatePost = async (id: string, post: PostInput): Promise<Post> => {
  if (useMock()) {
    const idx = localPosts.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Post not found");
    localPosts[idx] = { ...localPosts[idx], ...post, updatedAt: new Date().toISOString() };
    return localPosts[idx];
  }
  const { data } = await api.put<Post>(`/posts/${id}`, post);
  return data;
};

export const deletePost = async (id: string): Promise<void> => {
  if (useMock()) {
    localPosts = localPosts.filter((p) => p.id !== id);
    return;
  }
  await api.delete(`/posts/${id}`);
};
