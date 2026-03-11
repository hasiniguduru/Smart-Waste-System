import React, { useState } from 'react';
import { useWaste } from '../context/WasteContext';
import { Search, Download } from 'lucide-react';

const RecentRecords = () => {
  const { records } = useWaste();
  const [filter, setFilter] = useState('All');

  const filteredRecords = filter === 'All' 
    ? records 
    : records.filter(r => r.type === filter);

  const categories = ['All', 'Bio-degradable', 'Plastic', 'Paper', 'Metal'];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Recent Records</h1>
          <p className="text-slate-500">Detailed log of all waste collection activities</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  filter === cat 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-emerald-500/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search records..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="table-header">Date & Time</th>
                <th className="table-header">Location</th>
                <th className="table-header">Category</th>
                <th className="table-header">Weight</th>
                <th className="table-header">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="table-cell font-medium text-slate-900">{record.timestamp}</td>
                    <td className="table-cell">{record.location}</td>
                    <td className="table-cell">
                      <span className={`badge badge-${record.type.split('-')[0].toLowerCase()}`}>
                        {record.type}
                      </span>
                    </td>
                    <td className="table-cell font-bold text-slate-900">{record.weight} kg</td>
                    <td className="table-cell">
                      <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        Logged
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-slate-400 italic">
                    No records found for the selected category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecentRecords;
