import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Inayos ang import
import { 
  Search, Bell, MessageSquare, User, 
  Briefcase, Globe, Settings, Share2, PanelLeftClose 
} from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';

const Sidebar = () => {
  const menuItems = [
    { icon: <MessageSquare size={20} />, label: 'AI Chat', path: "/" },
    { icon: <User size={20} />, label: 'About me', path: "/about" },
    { icon: <Briefcase size={20} />, label: 'Projects', path: "/projects" },
    { icon: <Globe size={20} />, label: 'Community', path: "/community" },
    { icon: <MessageSquare size={20} />, label: 'Services', path: "/services" },
    { icon: <Settings size={20} />, label: 'Settings', path: "/settings" },
    { icon: <Share2 size={20} />, label: 'Integration', path: "/integration" },
  ];

  const location = useLocation();
  const [open, setOpen] = useState(true);
  const { user } = useAuthStore();
  const handleToggleSideBar = () => {
    setOpen(!open);
  };

  return (
    <div className={`flex flex-col h-screen border-r border-gray-200 bg-white p-4 transition-all duration-300 relative ${open ? "w-64" : "w-20"}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        {open ? (
          <h1 className="text-xl font-bold text-gray-800 transition-all duration-300 whitespace-nowrap">
            Rocky AI Studio
          </h1>
        ) : (
          <h1 className="text-xl font-bold text-gray-800 transition-all duration-300">
            {/* Logo placeholder */}
          </h1>
        )}
        <button className="p-1 hover:bg-gray-100 rounded-md border border-gray-200" onClick={handleToggleSideBar}>
          <PanelLeftClose 
            size={18} 
            className={`transition-transform duration-300 ${!open && "rotate-180"}`}
          />
        </button>
      </div>

      {/* Search & Notifications */}
      <div className="space-y-1 mb-6">
        {/* Search */}
        <div className="relative flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer group">
          <div className="flex items-center gap-3 text-gray-600">
            <Search size={20} />
            {open && <span className="font-medium">Search</span>}
          </div>
          {open && (
            <div className="flex gap-1">
              <kbd className="px-1.5 py-0.5 text-xs border rounded bg-gray-50 text-gray-400">⌘</kbd>
              <kbd className="px-1.5 py-0.5 text-xs border rounded bg-gray-50 text-gray-400">K</kbd>
            </div>
          )}
          {!open && (
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
              Search
            </div>
          )}
        </div>
        
        {/* Notifications */}
        <div className="relative flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer group">
          <div className="flex items-center gap-3 text-gray-600">
            <Bell size={20} />
            {open && <span className="font-medium">Notification</span>}
          </div>
          {open && <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">8</span>}
          {!open && (
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
              Notification
            </div>
          )}
        </div>
      </div>

      <hr className="mb-6 border-gray-100" />

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              style={{ backgroundColor: isActive ? '#EDF0F7' : 'transparent' }}
              className={`relative flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors group ${
                isActive ? "text-orange-600" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item.icon}
              {open && <span className="font-semibold">{item.label}</span>}
              
              {!open && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="mt-auto border-t border-gray-100 pt-4 px-2">
        <div className="relative flex items-center gap-3 group cursor-pointer">
          <div className="relative flex-shrink-0">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia" 
              alt="Avatar" 
              className="w-10 h-10 rounded-full object-cover bg-gray-200"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          {open && (
            <div className="overflow-hidden">
             {user ? (
  <div>
    <p>{user.name}</p>
  </div>
) : (
  <div>
    <p>Guest</p>
  </div>
)}
              <p className="text-xs text-gray-500 uppercase tracking-tight">client</p>
            </div>
          )}
          {!open && (
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
            {user.name}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;