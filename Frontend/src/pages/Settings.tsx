import React from 'react';
import { LogOut, ChevronRight, Bell, Shield, User } from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Tatanggalin nito ang token at user data sa store/storage
    navigate('/'); // I-redirect ang user pabalik sa simula
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Settings</h1>

      <div className="space-y-1">
        {/* Account Section */}
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <User size={20} />
              </div>
              <span className="text-gray-700 font-medium">Account Details</span>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4 border-t border-gray-50 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <Bell size={20} />
              </div>
              <span className="text-gray-700 font-medium">Notifications</span>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Logout Section */}
        <div className="mt-6">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-all active:scale-[0.98]"
          >
            <LogOut size={20} />
            Logout from Rocky AI Studio
          </button>
          <p className="text-center text-xs text-gray-400 mt-4 italic">
            You will need to login again to access the community features.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;