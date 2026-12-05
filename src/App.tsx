import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/home";
import Blog from "./pages/blog/page";
import CodeBlogPost from "./pages/blog/code/page";
import LinkVortexBlogPost from "./pages/blog/linkVortex/page";
import CicadaBlogPost from "./pages/blog/cicada/page";
import ChemistryBlogPost from "./pages/blog/chemistry/page";
import AlertBlogPost from "./pages/blog/alert/page";
import Brooklyn99BlogPost from "./pages/blog/brooklyn99/page";
import NYFBlogPost from "./pages/blog/newFlankeses/page";
import SimpleCTFBlogPost from "./pages/blog/simpleCTF/page";
import AgentSudoBlogPost from "./pages/blog/agentSudo/page";
import AnonymousBlogPost from "./pages/blog/anonymous/page";
import BoilerCTFBlogPost from "./pages/blog/boilerCTF/page";
import BountyHackerBlogPost from "./pages/blog/bountyHacker/page";
import KenobiBlogPost from "./pages/blog/kenobi/page";
import MrRobotBlogPost from "./pages/blog/mr-robot-ctf/page";
import OverpassBlogPost from "./pages/blog/overpass/page";
import PickleRickBlogPost from "./pages/blog/pickleRick/page";
import RootMeBlogPost from "./pages/blog/rootMe/page";
import LabGallery from "./pages/blog/gallery";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/code" element={<CodeBlogPost />} />
        <Route path="/blog/linkVortex" element={<LinkVortexBlogPost />} />
        <Route path="/blog/cicada" element={<CicadaBlogPost />} />
        <Route path="/blog/chemistry" element={<ChemistryBlogPost />} />
        <Route path="/blog/Alert" element={<AlertBlogPost />} />
        <Route path="/blog/BNN" element={<Brooklyn99BlogPost />} />
        <Route path="/blog/NYF" element={<NYFBlogPost />} />
        <Route path="/blog/simpleCTF" element={<SimpleCTFBlogPost />} />
        <Route path="/blog/AgentSudo" element={<AgentSudoBlogPost />} />
        <Route path="/blog/Anonymous" element={<AnonymousBlogPost />} />
        <Route path="/blog/BoilerCTF" element={<BoilerCTFBlogPost />} />
        <Route path="/blog/BountyHacker" element={<BountyHackerBlogPost />} />
        <Route path="/blog/Kenobi" element={<KenobiBlogPost />} />
        <Route path="/blog/MrRobotCTF" element={<MrRobotBlogPost />} />
        <Route path="/blog/Overpass" element={<OverpassBlogPost />} />
        <Route path="/blog/PickleRick" element={<PickleRickBlogPost />} />
        <Route path="/blog/RootMe" element={<RootMeBlogPost />} />
        <Route path="/blog/:slug" element={<LabGallery />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
