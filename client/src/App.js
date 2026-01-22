import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import FamilyProfile from './components/FamilyProfile';
import CampBrowser from './components/CampBrowser';
import Recommendations from './components/Recommendations';
import Schedule from './components/Schedule';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [families, setFamilies] = useState([]);
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFamilies();
  }, []);

  const loadFamilies = async () => {
    try {
      const response = await axios.get(`${API_URL}/families`);
      setFamilies(response.data);
      if (response.data.length > 0 && !selectedFamily) {
        setSelectedFamily(response.data[0]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading families:', error);
      setLoading(false);
    }
  };

  const handleFamilySelect = (family) => {
    setSelectedFamily(family);
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Summer Camp Planner...</h2>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>Summer Camp Planner 2026</h1>
          <p style={{ marginTop: '10px', fontSize: '18px', opacity: 0.9 }}>
            Find the perfect summer camps for your family in Oakland, CA
          </p>

          {families.length > 0 && (
            <div style={{ marginTop: '20px' }}>
              <label style={{ color: 'white', marginBottom: '8px' }}>Select Family:</label>
              <select
                value={selectedFamily?.id || ''}
                onChange={(e) => {
                  const family = families.find(f => f.id === parseInt(e.target.value));
                  handleFamilySelect(family);
                }}
                style={{ maxWidth: '300px' }}
              >
                {families.map(family => (
                  <option key={family.id} value={family.id}>{family.name}</option>
                ))}
              </select>
            </div>
          )}

          <nav className="nav">
            <button
              className={currentView === 'dashboard' ? 'active' : ''}
              onClick={() => setCurrentView('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={currentView === 'profile' ? 'active' : ''}
              onClick={() => setCurrentView('profile')}
            >
              Family Profile
            </button>
            <button
              className={currentView === 'browse' ? 'active' : ''}
              onClick={() => setCurrentView('browse')}
            >
              Browse Camps
            </button>
            <button
              className={currentView === 'recommendations' ? 'active' : ''}
              onClick={() => setCurrentView('recommendations')}
            >
              Recommendations
            </button>
            <button
              className={currentView === 'schedule' ? 'active' : ''}
              onClick={() => setCurrentView('schedule')}
            >
              Schedule
            </button>
          </nav>
        </div>
      </header>

      <div className="container">
        {currentView === 'dashboard' && (
          <Dashboard
            family={selectedFamily}
            onViewChange={setCurrentView}
          />
        )}
        {currentView === 'profile' && (
          <FamilyProfile
            family={selectedFamily}
            onUpdate={loadFamilies}
          />
        )}
        {currentView === 'browse' && (
          <CampBrowser family={selectedFamily} />
        )}
        {currentView === 'recommendations' && (
          <Recommendations family={selectedFamily} />
        )}
        {currentView === 'schedule' && (
          <Schedule family={selectedFamily} />
        )}
      </div>
    </div>
  );
}

export default App;
