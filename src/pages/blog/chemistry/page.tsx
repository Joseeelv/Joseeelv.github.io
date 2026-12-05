import markdown from "./2024-12-30-Chemistry.md?raw";
import BlogPost from "../../../components/blogPost";

export default function ChemistryBlogPost() {
  return <BlogPost machine="Chemistry" markdown={markdown} />;
}
