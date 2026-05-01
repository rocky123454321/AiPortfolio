import Topnavbar from "./components/Topnavbar";
import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";

import AIChat from "./pages/AIChat";
import AboutMe from "./pages/AboutMe";
import Projects from "./pages/Projects";
import Community from "./pages/Community";
import Services from "./pages/Services";
import Settings from "./pages/Settings";
import Integration from "./pages/Integration";

export default function App() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">

      {/* SIDEBAR - Fixed or Relative via its own component */}
      <Sidebar />

      {/* RIGHT SIDE CONTAINER */}
      <div className="flex flex-col flex-1 min-w-0 h-full">

        {/* TOP NAVBAR - Fixed at 52px */}
        <Topnavbar />

        {/* PAGE CONTENT - Removed overflow-y-auto to let Chatpage handle its own scrolling */}
        <div className="flex-1 relative">
          <Routes>
            <Route path="/" element={<AIChat />} />
            <Route path="/about" element={<AboutMe />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/community" element={<Community />} />
            <Route path="/services" element={<Services />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/integration" element={<Integration />} />
          </Routes>
        </div>

      </div>
    </div>
  );
}