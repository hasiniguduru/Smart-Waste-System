import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import WasteEntry from './components/WasteEntry';
import BinLocations from './components/BinLocations';
import RecentRecords from './components/RecentRecords';
import Alerts from './components/Alerts';
import WasteChart from './components/WasteChart';
import Login from './components/Login';
import { useWaste } from './context/WasteContext';
import './css/style.css';

const App = () => {
  const { user } = useWaste();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!user) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'entry': return <WasteEntry />;
      case 'bins': return <BinLocations />;
      case 'records': return <RecentRecords />;
      case 'alerts': return <Alerts />;
      case 'distribution': return <WasteChart />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
