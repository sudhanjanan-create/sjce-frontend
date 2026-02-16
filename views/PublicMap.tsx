
import React, { useState } from 'react';
import { MOCK_REGIONS, COLORS } from '../constants';
import { RiskLevel, RegionData } from '../types';
import { Info, Map as MapIcon, ShieldAlert, ArrowLeft, ChevronRight } from 'lucide-react';

const PublicMap: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return COLORS.high;
      case RiskLevel.MEDIUM: return COLORS.medium;
      case RiskLevel.LOW: return COLORS.low;
      default: return '#D1D5DB';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => window.location.hash = '/'} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#1E3A8A] flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="text-xl font-bold text-[#111827]">AegisHub</span>
            <span className="ml-2 px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-bold rounded uppercase">Public View</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#/login" className="text-sm font-medium text-[#1E3A8A] hover:underline">Authority Access</a>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Interactive Map Area (Simplified as SVG regions) */}
        <div className="flex-1 bg-blue-50 relative overflow-hidden flex items-center justify-center p-12">
          <div className="relative w-full h-full max-w-4xl aspect-[1.5/1] animate-[fade_0.5s_ease-out]">
            <svg viewBox="0 0 800 500" className="w-full h-full drop-shadow-2xl">
              {/* Region 1: North */}
              <path 
                d="M100,100 L400,50 L500,150 L300,250 L100,200 Z" 
                fill={MOCK_REGIONS[0].riskLevel === RiskLevel.HIGH ? COLORS.high : '#ddd'} 
                className={`cursor-pointer hover:opacity-80 transition-all duration-300 ${MOCK_REGIONS[0].riskLevel === RiskLevel.HIGH ? 'pulse-red' : ''}`}
                onClick={() => setSelectedRegion(MOCK_REGIONS[0])}
              />
              {/* Region 2: Central */}
              <path 
                d="M300,250 L500,150 L700,200 L650,400 L400,450 Z" 
                fill={COLORS.medium} 
                className="cursor-pointer hover:opacity-80 transition-all duration-300"
                onClick={() => setSelectedRegion(MOCK_REGIONS[1])}
              />
              {/* Region 3: South */}
              <path 
                d="M100,200 L300,250 L400,450 L150,480 Z" 
                fill={COLORS.low} 
                className="cursor-pointer hover:opacity-80 transition-all duration-300"
                onClick={() => setSelectedRegion(MOCK_REGIONS[2])}
              />
            </svg>
            
            {/* Map Legend */}
            <div className="absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Risk Intensity</span>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm font-medium">High Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span className="text-sm font-medium">Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-sm font-medium">Low Risk</span>
              </div>
            </div>
          </div>
        </div>

        {/* Region Info Side Panel */}
        <div className={`w-96 bg-white border-l border-gray-200 shadow-2xl transition-transform duration-300 absolute top-0 right-0 h-full z-20 ${selectedRegion ? 'translate-x-0' : 'translate-x-full'}`}>
          {selectedRegion && (
            <div className="h-full flex flex-col">
              <div className="p-6 flex justify-between items-center border-b border-gray-100">
                <h2 className="text-2xl font-bold text-[#111827]">{selectedRegion.name}</h2>
                <button onClick={() => setSelectedRegion(null)} className="p-1 hover:bg-gray-100 rounded-lg">
                  <ChevronRight />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Alert</span>
                    <div className="flex items-center gap-2 mt-1">
                      <ShieldAlert className={selectedRegion.riskLevel === RiskLevel.HIGH ? 'text-red-500' : 'text-amber-500'} size={20} />
                      <span className="text-lg font-bold text-[#111827]">{selectedRegion.disasterType}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-sm`} style={{ backgroundColor: getRiskColor(selectedRegion.riskLevel) }}>
                    {selectedRegion.riskLevel} RISK
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Public Advisory</span>
                  <p className="text-sm text-[#374151] leading-relaxed italic">
                    "{selectedRegion.advisory}"
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 font-medium">Risk Score</span>
                    <span className="text-sm font-bold text-[#111827]">{selectedRegion.riskScore}/100</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 font-medium">Nearest Shelter</span>
                    <span className="text-sm font-bold text-[#1E3A8A]">St. Maria Safe Haven</span>
                  </div>
                </div>

                <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex gap-3">
                    <Info className="text-[#1E3A8A] shrink-0" size={20} />
                    <div>
                      <span className="text-sm font-bold text-[#1E3A8A] block mb-1">Safety Protocols</span>
                      <p className="text-xs text-[#1E3A8A]/80 leading-relaxed">
                        Follow official evacuation routes. Ensure your emergency kit contains water, dry food, and basic medical supplies for 72 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50">
                <button className="w-full bg-[#1E3A8A] text-white py-4 rounded-xl font-bold hover:bg-[#1e3a8a]/90 transition-all">
                  Request Emergency Help
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default PublicMap;
