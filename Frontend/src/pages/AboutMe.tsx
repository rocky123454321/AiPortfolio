import React ,{useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  PlusSquare, Radio, MessageCircle, Share2, 
  Info, BarChart3, MessageSquare, Users, 
  Zap, Flag, ArrowRight, Globe, User, Mail
} from 'lucide-react';
import Contact from '../components/Contact.js'
const AboutMe = () => {
  const navigate = useNavigate()
  const [contactOpen , setcontactOpen] = useState(false)
  return (
    <div className="p-8 bg-white min-h-screen font-sans text-gray-900">
      
      {/* Welcome Header */}
      <h1 className="text-3xl font-bold mb-8">
        Welcome to Rocky AI Studio, an Online Portfolio
      </h1>

      {/* Top 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:shadow-sm transition-shadow">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-500"><PlusSquare size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">Full-stack Dev</h3>
            <p className="text-xs text-gray-400">MERN Stack Specialist.</p>
          </div>
        </div>
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:shadow-sm transition-shadow">
          <div className="p-2 bg-purple-50 rounded-lg text-purple-500"><Radio size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">AI Enthusiast</h3>
            <p className="text-xs text-gray-400">Exploring AI automation.</p>
          </div>
        </div>
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:shadow-sm transition-shadow">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-500"><MessageCircle size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">UI/UX Design</h3>
            <p className="text-xs text-gray-400">Minimalist & Clean UI.</p>
          </div>
        </div>
        <div className="p-4 border border-gray-100 rounded-xl flex items-start gap-4 hover:shadow-sm transition-shadow">
          <div className="p-2 bg-green-50 rounded-lg text-green-500"><Share2 size={20} /></div>
          <div>
            <h3 className="font-bold text-sm">Video Editing</h3>
            <p className="text-xs text-gray-400">Sharing dev roadmaps.</p>
          </div>
        </div>
      </div>

      {/* Orange Banner Section */}
      <div className="bg-[#FFF7ED] border border-[#FFEDD5] p-10 rounded-2xl mb-10 relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <h2 className="text-xl font-bold mb-3 text-gray-900">
            Rocky Jay Ducusin is a BSIT student at PLV.
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Currently focusing on building SaaS applications and learning AI engineering. 
            Passionate about creating efficient solutions that bridge the gap between 
            complex backend logic and beautiful, user-centric interfaces.
          </p>
          <div className="flex items-center gap-6">
            <button onClick={()=>setcontactOpen(!contactOpen) } className="bg-[#D94E28] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#BF3F1D] transition-colors">
              Contact Me
            </button>
            <button onClick={()=> navigate('/projects')} className="text-orange-600 font-semibold hover:underline text-sm">
              View Projects
            </button>
          </div>
        </div>
      </div>
 {contactOpen && <Contact onClose={() => setcontactOpen(false)} />}
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Projects", value: "15+", icon: <Info size={14}/> },
          { label: "Tech Stack", value: "MERN", icon: <Info size={14}/> },
          { label: "Experience", value: "1 Year", icon: <Info size={14}/> },
          { label: "Success Rate", value: "99%", icon: <Info size={14}/> },
        ].map((stat, i) => (
          <div key={i} className="p-6 border border-gray-100 rounded-xl bg-white relative">
            <div className="flex justify-between items-center text-gray-400 mb-6">
              <span className="text-sm font-bold text-gray-800">{stat.label}</span>
              {stat.icon}
            </div>
            <h4 className="text-3xl font-bold text-gray-900">{stat.value}</h4>
          </div>
        ))}
      </div>

      {/* Resources Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-lg">Resources</h2>
        <button className="flex items-center gap-2 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-50">
          <div className="grid grid-cols-2 gap-0.5"><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div><div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div></div>
          All Resources
        </button>
      </div>

      {/* Bottom Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 border border-gray-100 rounded-xl bg-white space-y-4">
          <div className="text-gray-400"><BarChart3 size={24} /></div>
          <h3 className="font-bold text-gray-800">Software Engineering Roadmap</h3>
          <p className="text-sm text-gray-500">
            A comprehensive guide for aspiring developers, covering frontend, backend, and the journey to AI.
          </p>
        </div>
        <div className="p-8 border border-gray-100 rounded-xl bg-white space-y-4">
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