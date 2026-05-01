import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import image from '../assets/image.png'
import { 
  PlusSquare, Radio, MessageCircle, Share2, 
  Info, BarChart3, MessageSquare, Users, 
  Zap, Flag, ArrowRight, Globe, User, Mail,
  Code2, Terminal, MonitorPlay, Box, Database, Cpu,
  Layout, Layers, Smartphone, GitBranch, Search
} from 'lucide-react';
import Contact from '../components/Contact.js'

const AboutMe = () => {
  const navigate = useNavigate()
  const [contactOpen , setcontactOpen] = useState(false)
  
  return (
    <div className="p-4 md:p-8 bg-white min-h-screen font-sans text-gray-900">
      
      {/* Welcome Header */}
      

      {/* Profile Section - Responsive Flex */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 mb-10 text-center lg:text-left">
        <div className="h-32 w-32 md:h-35 md:w-35 rounded-full overflow-hidden border border-gray-100 shrink-0 shadow-sm">
          <img src={image} className="h-full w-full object-cover" alt="Profile" />
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 flex-1 w-full">
          {/* Identity */}
          <div className="shrink-0">
            <div className="text-xl font-bold">Rocky Jay Ducusin</div>
            <div className="text-gray-500">rockyjayducusin3@gmail.com</div>
            <div className="text-sm text-gray-600 mb-1">Age: 18 • Student Developer</div>
            <div className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full inline-block font-medium">PLV - BSIT</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 flex-1">
            {/* Group 1: Programming Stack */}
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3">Programming Stack</p>
              <div className="flex-1">

  <div className="flex flex-wrap justify-center md:justify-start gap-2">
    {/* React */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-100 rounded-md">
      <Code2 size={13} className="text-blue-500" />
      <span className="text-[11px] font-semibold">React JS</span>
    </div>

    {/* Tailwind */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-sky-50 border border-sky-100 rounded-md">
      <Smartphone size={13} className="text-sky-500" />
      <span className="text-[11px] font-semibold">Tailwind CSS</span>
    </div>

    {/* TypeScript */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 border border-indigo-100 rounded-md">
      <Layers size={13} className="text-indigo-500" />
      <span className="text-[11px] font-semibold">TypeScript</span>
    </div>

    {/* MongoDB */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 border border-green-100 rounded-md">
      <Database size={13} className="text-green-600" />
      <span className="text-[11px] font-semibold">MongoDB</span>
    </div>

    {/* Express JS - Ginamit ang Zap para sa bilis */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md">
      <Zap size={13} className="text-gray-600" />
      <span className="text-[11px] font-semibold">Express JS</span>
    </div>

    {/* Node JS - Ginamit ang Cpu icon */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-100 rounded-md">
      <Cpu size={13} className="text-emerald-600" />
      <span className="text-[11px] font-semibold">Node JS</span>
    </div>

    {/* Mongoose - Ginamit ang Layout/Structure icon */}
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 border border-red-100 rounded-md">
      <Layout size={13} className="text-red-700" />
      <span className="text-[11px] font-semibold">Mongoose</span>
    </div>
  </div>
</div>
            </div>

            {/* Group 2: Tools & Software */}
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3">Tools & Software</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md">
                  <Terminal size={13} className="text-gray-600" />
                  <span className="text-[11px] font-semibold">VS Code</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md">
                  <Box size={13} className="text-pink-500" />
                  <span className="text-[11px] font-semibold">Figma</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md">
                  <GitBranch size={13} className="text-orange-600" />
                  <span className="text-[11px] font-semibold">Git/GitHub</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md">
                  <Zap size={13} className="text-yellow-500" />
                  <span className="text-[11px] font-semibold">Postman</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md">
                  <MonitorPlay size={13} className="text-purple-500" />
                  <span className="text-[11px] font-semibold">After Effects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-6">Services</h2>
      
      {/* Top 4 Cards Grid - Responsive columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:border-orange-200 transition-all">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-500 shrink-0"><PlusSquare size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">Full-stack Dev</h3>
            <p className="text-xs text-gray-400">Web App Specialist.</p>
          </div>
        </div>
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:border-purple-200 transition-all">
          <div className="p-2 bg-purple-50 rounded-lg text-purple-500 shrink-0"><Radio size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">AI Enthusiast</h3>
            <p className="text-xs text-gray-400">Exploring AI automation.</p>
          </div>
        </div>
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:border-blue-200 transition-all">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-500 shrink-0"><Layout size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">UI/UX Design</h3>
            <p className="text-xs text-gray-400">Minimalist & Clean UI.</p>
          </div>
        </div>
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:border-green-200 transition-all">
          <div className="p-2 bg-green-50 rounded-lg text-green-500 shrink-0"><Share2 size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">Video Editing</h3>
            <p className="text-xs text-gray-400">Sharing dev roadmaps.</p>
          </div>
        </div>
      </div>

      {/* Orange Banner Section */}
      <div className="bg-[#FFF7ED] border border-[#FFEDD5] p-6 md:p-10 rounded-2xl mb-10 relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <h2 className="text-lg md:text-xl font-bold mb-3 text-gray-900">
            Rocky Jay Ducusin is a BSIT student at PLV.
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Currently focusing on building SaaS applications and learning AI engineering. 
            Passionate about creating efficient solutions that bridge the gap between 
            complex backend logic and beautiful, user-centric interfaces.
          </p>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <button onClick={()=>setcontactOpen(!contactOpen) } className="bg-[#D94E28] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#BF3F1D] transition-colors w-full sm:w-auto">
              Contact Me
            </button>
            <button onClick={()=> navigate('/projects')} className="text-orange-600 font-semibold hover:underline text-sm w-full sm:w-auto text-center sm:text-left">
              View Projects
            </button>
          </div>
        </div>
      </div>

      {contactOpen && <Contact onClose={() => setcontactOpen(false)} />}

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Projects", value: "4", icon: <Info size={14}/> },
          { label: "Main Stack", value: "React/TS", icon: <Info size={14}/> },
          { label: "Experience", value: "1 Year", icon: <Info size={14}/> },
          { label: "Success Rate", value: "99%", icon: <Info size={14}/> },
        ].map((stat, i) => (
          <div key={i} className="p-4 md:p-6 border border-gray-100 rounded-xl bg-white relative">
            <div className="flex justify-between items-center text-gray-400 mb-4 md:mb-6">
              <span className="text-xs md:text-sm font-bold text-gray-800">{stat.label}</span>
              <span className="hidden sm:block">{stat.icon}</span>
            </div>
            <h4 className="text-xl md:text-3xl font-bold text-gray-900">{stat.value}</h4>
          </div>
        ))}
      </div>

      {/* Resources Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="font-bold text-lg">Resources</h2>
        <button className="flex items-center gap-2 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-50">
          <div className="grid grid-cols-2 gap-0.5"><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div></div>
          All Resources
        </button>
      </div>

      {/* Bottom Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 md:p-8 border border-gray-100 rounded-xl bg-white space-y-4">
          <div className="text-gray-400"><BarChart3 size={24} /></div>
          <h3 className="font-bold text-gray-800">Software Engineering Roadmap</h3>
          <p className="text-sm text-gray-500">
            A comprehensive guide for aspiring developers, covering frontend, backend, and the journey to AI.
          </p>
        </div>
        <div className="p-6 md:p-8 border border-gray-100 rounded-xl bg-white space-y-4">
          <div className="text-gray-400"><Flag size={24} /></div>
          <h3 className="font-bold text-gray-800">Personal Mission</h3>
          <p className="text-sm text-gray-500">
            To innovate and build digital tools that empower local communities and businesses through technology.
          </p>
        </div>
      </div>

    </div>
  );
};

export default AboutMe;