import React, { useEffect, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { useSignalEngine } from './services/SignalEngine';

function App() {
  const { startEngine, stopEngine } = useSignalEngine();
  const [engineStarted, setEngineStarted] = useState(false);

  useEffect(() => {
    // Only start once
    if (!engineStarted) {
      startEngine();
      setEngineStarted(true);
    }
    return () => stopEngine();
  }, [startEngine, stopEngine, engineStarted]);

  return (
    <div className="antialiased min-h-screen">
      <Dashboard />
    </div>
  );
}

export default App;
