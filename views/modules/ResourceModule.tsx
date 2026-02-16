
import React, { useState } from 'react';
import { GeminiService } from '../../services/geminiService';
import { MOCK_REGIONS } from '../../constants';
import { AIRecommendation, RegionData } from '../../types';
import { Sparkles, Package, Truck, Info, CheckCircle2, Loader2, Heart, Baby, Footprints } from 'lucide-react';

const ResourceModule: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<RegionData>(MOCK_REGIONS[0]);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const service = GeminiService.getInstance();
      const rec = await service.getResourceRecommendation(selectedRegion);
      setRecommendation(rec);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-[#1E3A8A] rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">AI Resource Coordination</h2>
          <p className="text-blue-100 text-lg opacity-90">
            Select a region and risk profile to generate AI-optimized relief distributions based on demographic vulnerability.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <select 
              className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/50 min-w-[200px]"
              value={selectedRegion.id}
              onChange={(e) => {
                const region = MOCK_REGIONS.find(r => r.id === e.target.value);
                if (region) setSelectedRegion(region);
                setRecommendation(null);
              }}
            >
              {MOCK_REGIONS.map(r => (
                <option key={r.id} value={r.id} className="text-gray-900">{r.name}</option>
              ))}
            </select>
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="bg-white text-[#1E3A8A] px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-50 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              {loading ? 'Analyzing Data...' : 'Generate AI Plan'}
            </button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 translate-y-1/4 translate-x-1/4">
          <Truck size={400} />
        </div>
      </div>

      {recommendation ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-[fade-up_0.5s_ease-out]">
          {/* Medical Supplies */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 text-red-600 rounded-lg"><Heart size={20} /></div>
              <h3 className="font-bold text-gray-800">Medical Supplies</h3>
            </div>
            <div className="space-y-4">
              <SupplyItem icon={<Package size={16} />} label="General Kits" value={recommendation.medicalKits.general} />
              <SupplyItem icon={<Baby size={16} />} label="Pediatric Kits" value={recommendation.medicalKits.pediatric} />
              <SupplyItem icon={<Footprints size={16} />} label="Mobility Kits" value={recommendation.medicalKits.mobility} />
            </div>
          </div>

          {/* Relief Supplies */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-50 text-teal-600 rounded-lg"><Truck size={20} /></div>
              <h3 className="font-bold text-gray-800">Relief Allocation</h3>
            </div>
            <div className="space-y-4">
              <SupplyItem label="Food Units" value={recommendation.reliefSupplies.foodUnits} />
              <SupplyItem label="Water (Liters)" value={recommendation.reliefSupplies.waterLiters} />
              <SupplyItem label="Temp Shelters" value={recommendation.reliefSupplies.temporaryShelters} />
            </div>
          </div>

          {/* Evacuation Planning */}
          <div className="bg-[#F9FAFB] p-6 rounded-2xl border border-gray-200 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><CheckCircle2 size={20} /></div>
              <h3 className="font-bold text-gray-800">Evacuation Plan</h3>
            </div>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase">Priority Order</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {recommendation.evacuationPlan.priority.map((p, i) => (
                    <span key={i} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-blue-800">
                      {i + 1}. {p}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase">Route Guidance</span>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed italic">
                  "{recommendation.evacuationPlan.routingPath}"
                </p>
              </div>
            </div>
            <button className="w-full bg-[#1E3A8A] text-white py-3 rounded-xl font-bold text-sm hover:shadow-lg transition-all">
              Dispatch to Coordination Units
            </button>
          </div>
        </div>
      ) : (
        !loading && (
          <div className="py-20 text-center text-gray-400">
            <Package size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-sm">Select a region and click "Generate AI Plan" to view recommended allocations.</p>
          </div>
        )
      )}

      <style>{`
        @keyframes fade-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

const SupplyItem: React.FC<{icon?: React.ReactNode, label: string, value: number}> = ({icon, label, value}) => (
  <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
    <div className="flex items-center gap-2 text-sm text-gray-600">
      {icon}
      <span>{label}</span>
    </div>
    <span className="font-bold text-gray-900">{value.toLocaleString()}</span>
  </div>
);

export default ResourceModule;
