import markdown from "./2024-07-29-kenobi.md?raw";
import BlogPost from "../../../components/blogPost";

export default function KenobiBlogPost() {
  return <BlogPost machine="Kenobi" markdown={markdown} />;
}
