
import React from 'react';
import { MOCK_REGIONS, COLORS } from '../../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const DemographicModule: React.FC = () => {
  const pieData = [
    { name: 'Elderly (65+)', value: MOCK_REGIONS.reduce((a, b) => a + b.elderlyCount, 0), color: '#F59E0B' },
    { name: 'Children (0-14)', value: MOCK_REGIONS.reduce((a, b) => a + b.childrenCount, 0), color: '#0EA5A4' },
    { name: 'Adults (15-64)', value: MOCK_REGIONS.reduce((a, b) => a + (b.population - b.elderlyCount - b.childrenCount), 0), color: '#1E3A8A' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#111827]">Demographic Intelligence</h2>
          <p className="text-gray-500">Aggregate population breakdown by regional quadrants</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50">Export PDF</button>
          <button className="px-4 py-2 bg-[#1E3A8A] text-white rounded-lg text-sm font-medium shadow-sm hover:bg-[#1e3a8a]/90">Apply Priority Overlay</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Breakdown Card */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  animationDuration={1500}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 w-full">
            <h3 className="font-bold text-gray-800">Age Distribution</h3>
            {pieData.map(item => (
              <div key={item.name} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Comparison */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-8">Vulnerability Density by Region</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={MOCK_REGIONS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#F9FAFB'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                />
                <Bar dataKey="elderlyCount" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={32} name="Elderly" />
                <Bar dataKey="childrenCount" fill="#0EA5A4" radius={[4, 4, 0, 0]} barSize={32} name="Children" />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detail Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Region</th>
              <th className="px-6 py-4 text-center">Total Household</th>
              <th className="px-6 py-4 text-center">Elderly %</th>
              <th className="px-6 py-4 text-center">Vulnerability Score</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_REGIONS.map(region => (
              <tr key={region.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-[#111827]">{region.name}</td>
                <td className="px-6 py-4 text-center text-gray-600">{(region.population / 3).toFixed(0)}</td>
                <td className="px-6 py-4 text-center">
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
                    {Math.round((region.elderlyCount / region.population) * 100)}%
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-red-500" 
                        style={{ width: `${region.riskScore}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-bold text-gray-700">{region.riskScore}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[#1E3A8A] font-bold text-sm hover:underline">View Local Map</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DemographicModule;
