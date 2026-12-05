import markdown from "./2024-12-02-alert.md?raw";
import BlogPost from "../../../components/blogPost";

export default function AlertBlogPost() {
  return <BlogPost machine="Alert" markdown={markdown} />;
}
