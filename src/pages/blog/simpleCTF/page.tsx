import markdown from "./2023-12-13-SimpleCTF.md?raw";
import BlogPost from "../../../components/blogPost";

export default function SimpleCTFBlogPost() {
  return <BlogPost machine="SimpleCTF" markdown={markdown} />;
}
