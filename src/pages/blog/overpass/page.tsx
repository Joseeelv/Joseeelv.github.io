import markdown from "./2023-09-20-Ovepass.md?raw";
import BlogPost from "../../../components/blogPost";

export default function OverpassBlogPost() {
  return <BlogPost machine="Overpass" markdown={markdown} />;
}
