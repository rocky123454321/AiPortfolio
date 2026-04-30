import React, { useState } from 'react';
import { ExternalLink, Code2, Info, LayoutGrid } from 'lucide-react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('Programming');

  const categories = ['Programming', 'Video Editing', 'Digital Arts'];
//
  const projectData = [
    {
      id: 1,
      title: 'Ai - Site Builder',
      description: 'Discover how linking to CRMs, analytics, and more enhances your bot.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80', 
      category: 'Programming'
    },
    {
      id: 2,
      title: 'Ai - Site Builder',
      description: 'Discover how linking to CRMs, analytics, and more enhances your bot.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
      category: 'Programming'
    },
    {
      id: 3,
      title: 'Ai - Site Builder',
      description: 'Discover how linking to CRMs, analytics, and more enhances your bot.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
      category: 'Programming'
    },
    {
      id: 4,
      title: 'Ai - Site Builder',
      description: 'Discover how linking to CRMs, analytics, and more enhances your bot.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
      category: 'Programming'
    }
  ];

  return (
    <div className="flex-1 bg-white min-h-screen p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Category Selection - Sinunod ang itsura sa screenshot */}
        <div className="flex gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-1 max-w-[280px] p-5 rounded-xl border flex items-center justify-between transition-all duration-200 ${
                activeCategory === cat 
                ? 'bg-[#F0F4FF] border-[#DCE4FF] text-[#4461F2]' // Soft blue active state
                : 'bg-white border-gray-100 text-gray-700 hover:border-gray-200'
              }`}
            >
              <span className="font-semibold text-[15px]">{cat}</span>
              <div className={`p-1 rounded-full border ${activeCategory === cat ? 'border-[#4461F2]/30' : 'border-gray-200'}`}>
                <Info size={14} className={activeCategory === cat ? 'text-[#4461F2]' : 'text-gray-400'} />
              </div>
            </button>
          ))}
        </div>

        {/* Section Title & Grid Toggle */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Projects</h2>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <LayoutGrid size={16} />
            <span>All Projects</span>
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectData.map((project) => (
            <div key={project.id} className="group border border-gray-100 rounded-[24px] p-6 bg-white hover:shadow-xl hover:shadow-gray-100 transition-all duration-300">
              
              {/* Image Container */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100 mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay with Source Code Link (Alternative Icon) */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button className="p-3 bg-white rounded-full text-gray-900 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all">
                    <Code2 size={20} />
                  </button>
                  <button className="p-3 bg-white rounded-full text-gray-900 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all delay-75">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>

              {/* Text Content */}
              <div className="space-y-2">
                <h3 className="font-bold text-lg text-gray-900">{project.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-[90%]">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Projects;