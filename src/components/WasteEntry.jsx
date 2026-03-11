import React, { useState } from 'react';
import { useWaste } from '../context/WasteContext';
import { Save, CheckCircle2, Box } from 'lucide-react';

const WasteEntry = () => {
  const { bins, addRecord } = useWaste();
  const [formData, setFormData] = useState({
    binId: '',
    weight: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedBin = bins.find(b => b.id === formData.binId);
    
    addRecord({
      ...formData,
      location: selectedBin.location,
      type: selectedBin.type,
      timestamp: new Date().toLocaleString()
    });

    setSuccess(true);
    setFormData({
      binId: '',
      weight: '',
      date: new Date().toISOString().split('T')[0]
    });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Waste Entry</h1>
        <p className="text-slate-500">Record new waste collection data</p>
      </div>

      <div className="card relative overflow-hidden">
        {success && (
          <div className="absolute inset-0 bg-emerald-600/95 flex flex-col items-center justify-center text-white z-10 animate-in fade-in duration-300">
            <CheckCircle2 size={64} className="mb-4" />
            <h3 className="text-2xl font-bold">Record Saved!</h3>
            <p className="opacity-90">The waste data has been successfully logged.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Select Bin Location</label>
              <select 
                required
                className="input-field"
                value={formData.binId}
                onChange={(e) => setFormData({...formData, binId: e.target.value})}
              >
                <option value="">Choose a bin...</option>
                {bins.map(bin => (
                  <option key={bin.id} value={bin.id}>
                    {bin.location} ({bin.type})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Collection Date</label>
              <input 
                type="date"
                required
                className="input-field"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Waste Weight (kg)</label>
            <div className="relative">
              <input 
                type="number"
                step="0.1"
                required
                placeholder="0.0"
                className="input-field pr-12"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">kg</span>
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
              <Save size={20} />
              <span>Save Record</span>
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-xl border border-blue-100 flex gap-4">
        <div className="bg-blue-100 p-2 rounded-lg text-blue-600 h-fit">
          <Box size={20} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Pro Tip</h4>
          <p className="text-sm text-blue-700 leading-relaxed">
            Ensure the weight is measured accurately before logging. The system automatically updates bin capacity and triggers alerts if thresholds are crossed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WasteEntry;
