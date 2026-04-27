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
    <div className="flex h-screen w-full overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar />

      {/* RIGHT SIDE */}
      <div className="flex flex-col flex-1">

        {/* TOP NAVBAR */}
        <Topnavbar />

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto  bg-gray-50">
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