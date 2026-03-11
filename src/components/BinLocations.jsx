import React from 'react';
import { useWaste } from '../context/WasteContext';
import { MapPin, Info } from 'lucide-react';

const BinLocations = () => {
  const { bins } = useWaste();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Bin Locations</h1>
        <p className="text-slate-500">Monitor campus-wide waste bin status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bins.map((bin) => {
          const percentage = Math.min((bin.current / bin.capacity) * 100, 100);
          const isFull = percentage >= 100;
          const isWarning = percentage >= 80;

          return (
            <div key={bin.id} className="card group hover:border-emerald-500/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-slate-100 p-2 rounded-lg text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                  <MapPin size={20} />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase">{bin.id}</span>
              </div>
              
              <h3 className="font-bold text-lg text-slate-800 mb-1">{bin.location}</h3>
              <p className="text-sm text-slate-500 mb-6">{bin.type} Bin</p>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-400">Capacity Status</span>
                  <span className={isFull ? 'text-rose-600' : isWarning ? 'text-amber-600' : 'text-emerald-600'}>
                    {percentage.toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      isFull ? 'bg-rose-500' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>{bin.current.toFixed(1)} kg</span>
                  <span>{bin.capacity} kg Max</span>
                </div>
              </div>

              {isFull && (
                <div className="mt-4 p-2 bg-rose-50 text-rose-700 text-[10px] font-bold uppercase rounded flex items-center gap-2">
                  <Info size={12} />
                  Requires Immediate Clearance
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BinLocations;
