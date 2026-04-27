import React, { useState } from 'react';
import { 
  MessageCircle, Heart, Share2, Users, 
  TrendingUp, Plus, MoreHorizontal, Search,
  Award, Flame, Filter
} from 'lucide-react';

const Community = () => {
  const [activeTab, setActiveTab] = useState('All Posts');

  const posts = [
    {
      id: 1,
      author: 'Rocky AI Admin',
      role: 'Founder',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rocky',
      content: 'Welcome to the Rocky AI Studio Community! 🚀 This is the place to share your AI-generated websites and digital arts. What are you working on today?',
      timestamp: '2h ago',
      likes: 42,
      comments: 12,
      tag: 'Announcement',
      color: 'text-orange-600 bg-orange-50'
    },
    {
      id: 2,
      author: 'Olivia Rhye',
      role: 'Client',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia',
      content: 'Just finished my first project using the AI Site Builder. The CRM integration is a game changer! Check out the results below.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
      timestamp: '5h ago',
      likes: 128,
      comments: 24,
      tag: 'Showcase',
      color: 'text-blue-600 bg-blue-50'
    }
  ];

  const suggestedGroups = [
    { name: 'React Developers', members: '1.2k', icon: <Users size={16} /> },
    { name: 'AI Artists', members: '850', icon: <Flame size={16} /> },
    { name: 'Digital Marketers', members: '2.1k', icon: <TrendingUp size={16} /> }
  ];

  return (
    <div className="flex-1 bg-[#F9FAFB] min-h-screen p-6 md:p-10 font-sans overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        
        {/* Upper Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Community</h1>
            <p className="text-gray-500 text-sm mt-1">Share ideas, get feedback, and grow with other creators.</p>
          </div>
          
          <div className="flex gap-3">
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search discussions..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all w-64"
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm hover:bg-orange-700 transition-all shadow-lg shadow-orange-200">
              <Plus size={18} />
              New Post
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Feed Section (Middle) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Filter Tabs */}
            <div className="flex items-center gap-6 border-b border-gray-200 mb-2">
              {['All Posts', 'Trending', 'Showcase', 'Help'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-bold transition-all relative ${
                    activeTab === tab ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Posts List */}
            {posts.map((post) => (
              <div key={post.id} className="bg-white border border-gray-100 rounded-[28px] p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex gap-4">
                    <div className="relative">
                      <img src={post.avatar} alt="Avatar" className="w-12 h-12 rounded-full bg-gray-100 object-cover" />
                      <div className="absolute -bottom-1 -right-1 bg-green-500 border-2 border-white w-3.5 h-3.5 rounded-full"></div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-gray-900 leading-none">{post.author}</h4>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${post.color}`}>
                          {post.role}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{post.timestamp} • {post.tag}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:bg-gray-50 p-2 rounded-full transition-colors">
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                <p className="text-gray-700 leading-relaxed mb-5 text-[15px] font-medium">
                  {post.content}
                </p>

                {post.image && (
                  <div className="mb-5 rounded-[20px] overflow-hidden border border-gray-100">
                    <img src={post.image} alt="Post content" className="w-full h-auto max-h-[400px] object-cover" />
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex gap-6">
                    <button className="flex items-center gap-2 text-gray-500 hover:text-orange-600 transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-orange-50">
                        <Heart size={18} className="group-active:scale-125 transition-transform" />
                      </div>
                      <span className="text-sm font-semibold">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-blue-50">
                        <MessageCircle size={18} />
                      </div>
                      <span className="text-sm font-semibold">{post.comments}</span>
                    </button>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar (Sidebar widgets) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Community Stats Card */}
            <div className="bg-white border border-gray-100 rounded-[28px] p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users size={18} className="text-orange-600" />
                Community Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Members</p>
                  <p className="text-xl font-black text-gray-800">8,432</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Online</p>
                  <p className="text-xl font-black text-green-600">124</p>
                </div>
              </div>
            </div>

            {/* Trending Groups */}
            <div className="bg-white border border-gray-100 rounded-[28px] p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-orange-600" />
                Trending Groups
              </h3>
              <div className="space-y-4">
                {suggestedGroups.map((group, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all">
                        {group.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{group.name}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{group.members} members</p>
                      </div>
                    </div>
                    <button className="text-[10px] font-bold text-orange-600 hover:underline">JOIN</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Pro Badge Card */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-[28px] p-6 text-white shadow-lg shadow-orange-200">
              <Award className="mb-3 text-orange-200" size={32} />
              <h3 className="font-bold text-lg mb-1">Pro Membership</h3>
              <p className="text-orange-100 text-xs leading-relaxed mb-4">
                Get exclusive access to premium AI assets and priority support.
              </p>
              <button className="w-full py-2.5 bg-white text-orange-600 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors">
                Upgrade Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;