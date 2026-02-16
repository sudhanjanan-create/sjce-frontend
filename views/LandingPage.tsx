
import React from 'react';
import Navbar from '../components/Navbar';
import { COLORS } from '../constants';
import { Shield, MapPin, Users, Zap, ArrowRight, Activity, Clock, Heart } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-center lg:text-left z-10">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-[#111827] leading-tight opacity-0 animate-[fade-up_0.6s_ease-out_forwards]">
              Predict. <span className="text-[#1E3A8A]">Prioritize.</span> Protect.
            </h1>
            <p className="mt-6 text-xl text-[#4B5563] max-w-lg mx-auto lg:mx-0 opacity-0 animate-[fade-up_0.6s_ease-out_0.2s_forwards]">
              AegisHub enables proactive disaster and health risk coordination with specialized demographic intelligence to protect those who need it most.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-[fade-up_0.6s_ease-out_0.4s_forwards]">
              <a href="#/public-map" className="bg-[#1E3A8A] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#1e3a8a]/90 transition-all transform hover:scale-105 shadow-lg">
                View Risk Map <ArrowRight size={20} />
              </a>
              <a href="#/login" className="bg-white border-2 border-[#1E3A8A] text-[#1E3A8A] px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all">
                Authority Login
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 mt-16 lg:mt-0 relative">
            <div className="relative z-10 float-animation">
              <img 
                src="https://picsum.photos/seed/dashboard/800/600" 
                alt="Dashboard Mockup" 
                className="rounded-2xl shadow-2xl border border-gray-200"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100 rounded-full blur-3xl -z-10 opacity-60"></div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#111827]">Why Reactive Response Is Not Enough</h2>
          <p className="mt-4 text-[#4B5563] max-w-2xl mx-auto">Traditional disaster response often lacks the granular data needed to protect vulnerable groups effectively.</p>
          
          <div className="mt-16 grid md:grid-cols-3 gap-12">
            {[
              { icon: Clock, title: 'Delayed Relief', desc: 'Resource distribution often starts after the disaster peaks.' },
              { icon: Activity, title: 'Overcrowded Shelters', desc: 'Imbalanced allocation leads to critical capacity failures.' },
              { icon: Users, title: 'Vulnerable Overlooked', desc: 'The elderly and children are often last to receive specific care.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-6">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#111827]">{item.title}</h3>
                <p className="mt-2 text-[#4B5563]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-[#F9FAFB]" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#111827]">The AegisHub Approach</h2>
            <p className="mt-4 text-[#4B5563]">Modern intelligence for mission-critical disaster management.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Risk Prediction', desc: 'Predictive engines forecast outbreaks and climate events weeks in advance.', color: 'blue' },
              { title: 'Demographic Planning', desc: 'Area-level intelligence on elderly and child population density.', color: 'teal' },
              { title: 'Priority Layer', desc: 'Automated prioritization of high-risk zones and mobility-impaired citizens.', color: 'indigo' },
              { title: 'Resource Optimization', desc: 'AI-driven supply chain suggestions for medical and food kits.', color: 'cyan' }
            ].map((card, i) => (
              <div 
                key={i} 
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                  <Shield size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-3">{card.title}</h3>
                <p className="text-[#4B5563] text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#1E3A8A] flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="text-white font-bold text-lg">AegisHub</span>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Compliance</a>
            <a href="#" className="hover:text-white transition-colors">Resources</a>
          </div>
          <div className="text-sm">
            © 2024 AegisHub. Government-grade safety tech.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
