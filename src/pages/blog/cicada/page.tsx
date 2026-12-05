import markdown from "./2024-12-31-Cicada.md?raw";
import BlogPost from "../../../components/blogPost";

export default function CicadaBlogPost() {
  return <BlogPost machine="Cicada" markdown={markdown} />;
}
