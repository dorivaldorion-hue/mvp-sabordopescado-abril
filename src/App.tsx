import React, { useState, useEffect } from 'react';
import ClientApp from './ClientApp';
import Admin from './Admin';
import Login from './Login';

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentHash(window.location.hash);
    };

    window.addEventListener('hashchange', handleLocationChange);
    return () => window.removeEventListener('hashchange', handleLocationChange);
  }, []);

  // Safe manual hash routing!
  if (currentHash.startsWith('#/admin')) return <Admin />;
  if (currentHash.startsWith('#/login')) return <Login />;
  
  // Return the main app for everything else, including empty hash, #cardapio, #bebidas, etc.
  return <ClientApp />;
}
