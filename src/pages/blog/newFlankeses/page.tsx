import markdown from "./2024-07-26-NTF.md?raw";
import BlogPost from "../../../components/blogPost";

export default function NYFBlogPost() {
  return <BlogPost machine="NYF" markdown={markdown} />;
}
