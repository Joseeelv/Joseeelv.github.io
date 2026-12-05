import markdown from "./2023-09-23-pickleRick.md?raw";
import BlogPost from "../../../components/blogPost";

export default function PickleRickBlogPost() {
  return <BlogPost machine="PickleRick" markdown={markdown} />;
}
