import markdown from "./2025-04-23-Code.md?raw";
import BlogPost from "../../../components/blogPost";

export default function CodeBlogPost() {
  return <BlogPost machine="Code" markdown={markdown} />;
}
