import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';

/**
 * FinPilot App Entry Point
 * Handles high-level routing via state for a single-page application experience.
 */
function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
      {currentPage === 'landing' ? (
        <LandingPage />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <h1 className="text-4xl font-bold mb-4">Page Under Construction</h1>
          <button 
            onClick={() => setCurrentPage('landing')}
            className="px-6 py-2 bg-indigo-600 rounded-full hover:bg-indigo-500 transition-colors"
          >
            Back to Home
          </button>
        </div>
      )}
    </div>
  );
}

export default App;