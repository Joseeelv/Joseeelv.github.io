import markdown from "./2023-09-25-rootMe.md?raw";
import BlogPost from "../../../components/blogPost";

export default function RootMeBlogPost() {
  return <BlogPost machine="RootMe" markdown={markdown} />;
}
