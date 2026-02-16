
import React from 'react';
import { MOCK_REGIONS } from '../../constants';
import { Shield, Users, Activity, MapPin } from 'lucide-react';

const ShelterModule: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {MOCK_REGIONS.map((region, i) => (
            <div key={region.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{region.name} Central</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                    <MapPin size={12} />
                    <span>Sector {i + 1}-A, Main Terminal</span>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  region.shelterOccupied >= region.shelterCapacity ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                }`}>
                  {region.shelterOccupied >= region.shelterCapacity ? 'Full' : 'Available'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Capacity</p>
                  <p className="text-xl font-bold text-gray-900">{region.shelterCapacity}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Occupied</p>
                  <p className="text-xl font-bold text-gray-900">{region.shelterOccupied}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Staff</p>
                  <p className="text-xl font-bold text-[#1E3A8A]">{(region.shelterOccupied / 20).toFixed(0)}</p>
                </div>
              </div>

              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-6">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    (region.shelterOccupied / region.shelterCapacity) > 0.8 ? 'bg-red-500' : 'bg-[#1E3A8A]'
                  }`}
                  style={{ width: `${(region.shelterOccupied / region.shelterCapacity) * 100}%` }}
                />
              </div>

              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Shield size={14} className="text-blue-500" />
                  <span>Elderly Support Available</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Activity size={14} className="text-emerald-500" />
                  <span>Medical Ward Active</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-100 rounded-2xl relative min-h-[400px] overflow-hidden">
          <img 
            src="https://picsum.photos/seed/map-shelters/800/800" 
            alt="Shelter Map" 
            className="w-full h-full object-cover opacity-60 grayscale"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-gray-900/80 to-transparent">
            <div className="bg-white/90 backdrop-blur p-6 rounded-2xl">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Real-time Proximity Analysis</h4>
              <p className="text-sm text-gray-600 mb-4">Shelters in Region 1 are approaching critical threshold. AI recommends redirecting South-Coast evacuees to Central Hub.</p>
              <button className="w-full bg-[#1E3A8A] text-white py-3 rounded-xl font-bold text-sm">Update Route Guidance</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShelterModule;
