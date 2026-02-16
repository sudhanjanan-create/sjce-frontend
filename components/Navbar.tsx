
import React, { useState, useEffect } from 'react';
import { NAV_LINKS, COLORS } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-[#1E3A8A]`}>
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1E3A8A]">AegisHub</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[#4B5563] hover:text-[#1E3A8A] font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="#/login" 
            className="text-[#4B5563] hover:text-[#1E3A8A] font-medium hidden sm:block"
          >
            Login
          </a>
          <a 
            href="#/public-map" 
            className="bg-[#1E3A8A] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#1e3a8a]/90 transition-all transform hover:scale-[1.03] active:scale-95 shadow-sm"
          >
            Public Map
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
