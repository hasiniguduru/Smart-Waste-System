import React from 'react';
import { useWaste } from '../context/WasteContext';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const WasteChart = () => {
  const { records } = useWaste();

  const stats = records.reduce((acc, rec) => {
    acc[rec.type] = (acc[rec.type] || 0) + parseFloat(rec.weight);
    return acc;
  }, { 'Bio-degradable': 0, 'Plastic': 0, 'Paper': 0, 'Metal': 0 });

  const pieData = {
    labels: Object.keys(stats),
    datasets: [
      {
        data: Object.values(stats),
        backgroundColor: [
          '#10b981', // Emerald
          '#3b82f6', // Blue
          '#f59e0b', // Amber
          '#ef4444', // Rose
        ],
        borderWidth: 0,
        hoverOffset: 10
      },
    ],
  };

  // Group by date for bar chart
  const dailyStats = records.reduce((acc, rec) => {
    const date = rec.date;
    acc[date] = (acc[date] || 0) + parseFloat(rec.weight);
    return acc;
  }, {});

  const sortedDates = Object.keys(dailyStats).sort().slice(-7);
  const barData = {
    labels: sortedDates,
    datasets: [
      {
        label: 'Total Waste (kg)',
        data: sortedDates.map(date => dailyStats[date]),
        backgroundColor: '#10b981',
        borderRadius: 8,
        barThickness: 32
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Waste Distribution</h1>
        <p className="text-slate-500">Visual analytics of campus waste patterns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Category Distribution</h3>
            <p className="text-sm text-slate-500">Breakdown of waste types collected</p>
          </div>
          <div className="h-80 flex items-center justify-center">
            <Pie 
              data={pieData} 
              options={{ 
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } }
                }
              }} 
            />
          </div>
        </div>

        <div className="card">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Daily Collection</h3>
            <p className="text-sm text-slate-500">Total weight collected over the last 7 days</p>
          </div>
          <div className="h-80">
            <Bar 
              data={barData} 
              options={{ 
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { display: false } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </div>
        </div>
      </div>

      <div className="card bg-emerald-900 text-white border-none p-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-md">
            <h3 className="text-2xl font-bold mb-3">Sustainability Insights</h3>
            <p className="text-emerald-100 leading-relaxed">
              Based on the current data, your campus has diverted <span className="font-bold text-white">{(stats['Bio-degradable'] + stats['Paper']).toFixed(1)} kg</span> of organic waste from landfills this month. Keep up the great work!
            </p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold">84%</p>
              <p className="text-[10px] font-bold uppercase text-emerald-400">Recycling Rate</p>
            </div>
            <div className="w-px h-12 bg-emerald-700" />
            <div className="text-center">
              <p className="text-3xl font-bold">12</p>
              <p className="text-[10px] font-bold uppercase text-emerald-400">Bins Optimized</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteChart;
