import React from 'react';
import { useWaste } from '../context/WasteContext';
import { Leaf, Recycle, FileText, Box, TrendingUp, PlusCircle, Bell } from 'lucide-react';

const Dashboard = () => {
  const { records } = useWaste();

  const stats = records.reduce((acc, rec) => {
    acc[rec.type] = (acc[rec.type] || 0) + parseFloat(rec.weight);
    acc.total += parseFloat(rec.weight);
    return acc;
  }, { 'Bio-degradable': 0, 'Plastic': 0, 'Paper': 0, 'Metal': 0, total: 0 });

  const cards = [
    { label: 'Bio-degradable', value: stats['Bio-degradable'], icon: Leaf, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Plastic Waste', value: stats['Plastic'], icon: Recycle, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Paper Waste', value: stats['Paper'], icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Metal Waste', value: stats['Metal'], icon: Box, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Campus Overview</h1>
          <p className="text-slate-500">Real-time waste collection statistics</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Collected</p>
            <p className="text-xl font-bold text-slate-800">{stats.total.toFixed(2)} kg</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="stat-card">
            <div className="flex justify-between items-start mb-4">
              <div className={`${card.bg} ${card.color} p-3 rounded-xl`}>
                <card.icon size={24} />
              </div>
            </div>
            <p className="stat-label">{card.label}</p>
            <p className="stat-value">{card.value.toFixed(1)} <span className="text-sm font-normal text-slate-400">kg</span></p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h2 className="text-lg font-bold mb-6">Collection Trend</h2>
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <p className="text-slate-400 italic">Chart will be displayed in the Distribution section</p>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-bold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full text-left p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <PlusCircle size={18} />
              </div>
              <span className="font-medium text-slate-700">New Entry</span>
            </button>
            <button className="w-full text-left p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors flex items-center gap-3">
              <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                <Bell size={18} />
              </div>
              <span className="font-medium text-slate-700">View Alerts</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
