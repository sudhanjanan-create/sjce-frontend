
import React, { useState, useEffect } from 'react';
import LandingPage from './views/LandingPage';
import PublicMap from './views/PublicMap';
import Login from './views/Login';
import AuthorityDashboard from './views/AuthorityDashboard';

const App: React.FC = () => {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderView = () => {
    switch (currentHash) {
      case '#/': return <LandingPage />;
      case '#/public-map': return <PublicMap />;
      case '#/login': return <Login />;
      case '#/dashboard': return <AuthorityDashboard />;
      default: return <LandingPage />;
    }
  };

  return (
    <div className="transition-opacity duration-300">
      {renderView()}
    </div>
  );
};

export default App;
