
import React from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Users, 
  Package, 
  Home, 
  Bell, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'risk-map', label: 'Risk Map', icon: MapIcon },
  { id: 'demographics', label: 'Demographics', icon: Users },
  { id: 'resources', label: 'Resource Planning', icon: Package },
  { id: 'shelter', label: 'Shelters', icon: Home },
  { id: 'alerts', label: 'Alerts & Dispatch', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed, activeView, setActiveView }) => {
  return (
    <div className={`bg-[#111827] text-white transition-all duration-300 flex flex-col h-screen sticky top-0 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-6 flex items-center justify-between">
        {!collapsed && <span className="text-xl font-bold">AegisHub</span>}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-gray-800 rounded-lg transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 mt-6 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-lg mb-1 transition-all ${
                isActive ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && <span className="font-medium whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-800">
        <button 
          onClick={() => window.location.hash = '/'}
          className="w-full flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-red-900/20 hover:text-red-400 transition-all"
        >
          <LogOut size={20} className="shrink-0" />
          {!collapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
