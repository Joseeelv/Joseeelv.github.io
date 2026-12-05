import markdown from "./2024-07-24-mrRobot.md?raw";
import BlogPost from "../../../components/blogPost";

export default function MrRobotBlogPost() {
  return <BlogPost machine="MrRobotCTF" markdown={markdown} />;
}
