import React from 'react';
import { useWaste } from '../context/WasteContext';
import { AlertTriangle, XCircle, Trash2, CheckCircle, Bell } from 'lucide-react';

const Alerts = () => {
  const { alerts, clearAlerts } = useWaste();

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">System Alerts</h1>
          <p className="text-slate-500">Critical notifications and capacity warnings</p>
        </div>
        {alerts.length > 0 && (
          <button 
            onClick={clearAlerts}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-4">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`alert-card ${alert.type === 'danger' ? 'alert-danger' : 'alert-warning'}`}
            >
              <div className={`p-2 rounded-lg ${alert.type === 'danger' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                {alert.type === 'danger' ? <XCircle size={24} /> : <AlertTriangle size={24} />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-lg">
                    {alert.type === 'danger' ? 'Critical Alert' : 'System Warning'}
                  </h3>
                  <span className="text-xs font-semibold opacity-60">{alert.timestamp}</span>
                </div>
                <p className="text-sm leading-relaxed opacity-90">{alert.message}</p>
                <div className="mt-4 flex gap-3">
                  <button className={`px-4 py-1.5 rounded-lg text-xs font-bold ${
                    alert.type === 'danger' ? 'bg-rose-600 text-white' : 'bg-amber-600 text-white'
                  }`}>
                    Acknowledge
                  </button>
                  <button className="px-4 py-1.5 rounded-lg text-xs font-bold bg-white/50 border border-current">
                    View Bin
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="card py-20 flex flex-col items-center justify-center text-center">
            <div className="bg-emerald-50 text-emerald-600 p-6 rounded-full mb-4">
              <CheckCircle size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">System Clear</h3>
            <p className="text-slate-500 max-w-xs">
              All bins are within safe capacity limits. No active alerts at this time.
            </p>
          </div>
        )}
      </div>

      <div className="card bg-slate-900 text-white border-none overflow-hidden relative">
        <div className="relative z-10">
          <h4 className="text-lg font-bold mb-2">Threshold Settings</h4>
          <p className="text-slate-400 text-sm mb-6">Configure when the system should notify you about bin levels.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 p-4 rounded-xl">
              <p className="text-[10px] font-bold uppercase text-slate-500 mb-1">Warning Threshold</p>
              <p className="text-xl font-bold">80% <span className="text-xs font-normal text-slate-500">Full</span></p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <p className="text-[10px] font-bold uppercase text-slate-500 mb-1">Critical Threshold</p>
              <p className="text-xl font-bold">95% <span className="text-xs font-normal text-slate-500">Full</span></p>
            </div>
          </div>
        </div>
        <div className="absolute -right-8 -bottom-8 text-white/5 transform -rotate-12">
          <Bell size={160} />
        </div>
      </div>
    </div>
  );
};

export default Alerts;
