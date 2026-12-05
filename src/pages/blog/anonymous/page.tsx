import markdown from "./2024-07-31-anonymous.md?raw";
import BlogPost from "../../../components/blogPost";

export default function AnonymousBlogPost() {
  return <BlogPost machine="Anonymous" markdown={markdown} />;
}
