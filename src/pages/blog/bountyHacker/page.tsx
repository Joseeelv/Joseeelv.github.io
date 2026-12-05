import markdown from "./2023-11-08-bh.md?raw";
import BlogPost from "../../../components/blogPost";

export default function BountyHackerBlogPost() {
  return <BlogPost machine="BountyHacker" markdown={markdown} />;
}
