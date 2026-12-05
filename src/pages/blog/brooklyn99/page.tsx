import markdown from "./2024-03-06-brooklyn99.md?raw";
import BlogPost from "../../../components/blogPost";

export default function Brooklyn99BlogPost() {
  return <BlogPost machine="BNN" markdown={markdown} />;
}
