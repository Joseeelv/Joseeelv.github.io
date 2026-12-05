import markdown from "./2023-09-19-as.md?raw";
import BlogPost from "../../../components/blogPost";

export default function AgentSudoBlogPost() {
  return <BlogPost machine="AgentSudo" markdown={markdown} />;
}
