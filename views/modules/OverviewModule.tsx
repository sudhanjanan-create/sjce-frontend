
import React from 'react';
import { MOCK_REGIONS, COLORS } from '../../constants';
import { Users, AlertTriangle, Home, Package, TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', risk: 4000 },
  { name: 'Tue', risk: 3000 },
  { name: 'Wed', risk: 2000 },
  { name: 'Thu', risk: 2780 },
  { name: 'Fri', risk: 1890 },
  { name: 'Sat', risk: 2390 },
  { name: 'Sun', risk: 3490 },
];

const OverviewModule: React.FC = () => {
  const totalPop = MOCK_REGIONS.reduce((acc, r) => acc + r.population, 0);
  const totalElderly = MOCK_REGIONS.reduce((acc, r) => acc + r.elderlyCount, 0);
  const totalKits = MOCK_REGIONS.reduce((acc, r) => acc + r.medicalKitsNeeded, 0);

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Population" 
          value={totalPop.toLocaleString()} 
          trend="+2.1%" 
          trendUp={true} 
          icon={<Users className="text-blue-600" />} 
          bg="bg-blue-50"
        />
        <StatCard 
          label="Elderly Population" 
          value={totalElderly.toLocaleString()} 
          trend="-0.4%" 
          trendUp={false} 
          icon={<Users className="text-amber-600" />} 
          bg="bg-amber-50"
        />
        <StatCard 
          label="Critical Risk Level" 
          value="High" 
          trend="Increasing" 
          trendUp={true} 
          icon={<AlertTriangle className="text-red-600" />} 
          bg="bg-red-50"
        />
        <StatCard 
          label="Medical Kits Needed" 
          value={totalKits.toLocaleString()} 
          trend="+120" 
          trendUp={true} 
          icon={<Package className="text-emerald-600" />} 
          bg="bg-emerald-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-bold text-[#111827]">Predicted Risk Trend</h3>
              <p className="text-sm text-gray-500">7-day outlook for the North Quadrant</p>
            </div>
            <select className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.1}/>
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="risk" stroke={COLORS.primary} strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shelter Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-[#111827] mb-6">Shelter Availability</h3>
          <div className="space-y-6">
            {MOCK_REGIONS.map(region => (
              <div key={region.id}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">{region.name}</span>
                  <span className="text-xs text-gray-500">{Math.round((region.shelterOccupied / region.shelterCapacity) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      (region.shelterOccupied / region.shelterCapacity) > 0.8 ? 'bg-red-500' : 'bg-[#1E3A8A]'
                    }`}
                    style={{ width: `${(region.shelterOccupied / region.shelterCapacity) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 rounded-xl border-2 border-dashed border-gray-200 text-gray-400 font-medium hover:border-blue-300 hover:text-blue-500 transition-all">
            + Connect New Shelter
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{label: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode, bg: string}> = ({label, value, trend, trendUp, icon, bg}) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${bg}`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
        {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {trend}
      </div>
    </div>
    <p className="text-sm font-medium text-gray-500">{label}</p>
    <p className="text-2xl font-bold text-[#111827] mt-1">{value}</p>
  </div>
);

export default OverviewModule;
