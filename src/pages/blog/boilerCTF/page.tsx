import markdown from "./2024-07-25-boilerCTF.md?raw";
import BlogPost from "../../../components/blogPost";

export default function BoilerCTFBlogPost() {
  return <BlogPost machine="BoilerCTF" markdown={markdown} />;
}
