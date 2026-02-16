
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import OverviewModule from './modules/OverviewModule';
import DemographicModule from './modules/DemographicModule';
import ResourceModule from './modules/ResourceModule';
import ShelterModule from './modules/ShelterModule';
import { Bell, Search, User, Moon, Sun } from 'lucide-react';

const AuthorityDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const renderContent = () => {
    switch (activeView) {
      case 'overview': return <OverviewModule />;
      case 'demographics': return <DemographicModule />;
      case 'resources': return <ResourceModule />;
      case 'shelter': return <ShelterModule />;
      default: return <div className="p-8 text-gray-500">Feature coming soon...</div>;
    }
  };

  return (
    <div className={`flex min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'bg-[#F9FAFB] text-gray-900'}`}>
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
        activeView={activeView} 
        setActiveView={setActiveView} 
      />

      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-[#111827]">
              {activeView.charAt(0).toUpperCase() + activeView.slice(1)}
            </h1>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search region or alert..."
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-all"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="h-8 w-px bg-gray-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-[#111827]">Dr. Elena Vance</p>
                <p className="text-xs text-gray-500">Director of Safety</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1E3A8A] font-bold group-hover:ring-2 group-hover:ring-blue-500 transition-all">
                EV
              </div>
            </div>
          </div>
        </header>

        {/* Main Dynamic Content Area */}
        <main className="p-8 animate-[fade-in_0.4s_ease-out]">
          {renderContent()}
        </main>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default AuthorityDashboard;
