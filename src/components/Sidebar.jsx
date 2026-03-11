import React from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  MapPin, 
  History, 
  Bell, 
  PieChart,
  Trash2,
  LogOut
} from 'lucide-react';
import { useWaste } from '../context/WasteContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { user, logout } = useWaste();
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'entry', label: 'Waste Entry', icon: PlusCircle },
    { id: 'bins', label: 'Bin Locations', icon: MapPin },
    { id: 'records', label: 'Recent Records', icon: History },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'distribution', label: 'Waste Distribution', icon: PieChart },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-slate-100">
        <div className="bg-emerald-600 p-2 rounded-lg text-white">
          <Trash2 size={24} />
        </div>
        <h1 className="font-bold text-xl text-slate-800 tracking-tight">SWSMS</h1>
      </div>
      
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 p-4 rounded-xl mb-4">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Logged in as</p>
          <p className="text-sm font-bold text-slate-700">{user?.name || 'Admin User'}</p>
          <p className="text-xs text-slate-500">Campus Coordinator</p>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors font-medium"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
