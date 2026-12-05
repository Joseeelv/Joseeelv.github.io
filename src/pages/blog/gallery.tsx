import { Navigate, useParams } from "react-router-dom";
import BlogPost from "../../components/blogPost";
import { blogData } from "../../data/blogData";

export default function LabGallery() {
  const { slug } = useParams();
  const lab = blogData.blogs.find(
    (entry) => entry.title.toLowerCase() === slug?.toLowerCase(),
  );

  if (!lab) return <Navigate to="/blog" replace />;

  return (
    <BlogPost
      machine={lab.title}
      heading={`${lab.title} Gallery`}
      markdown={lab.description}
    />
  );
}
