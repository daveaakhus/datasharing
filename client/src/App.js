import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import FamilyProfile from './components/FamilyProfile';
import CampBrowser from './components/CampBrowser';
import Recommendations from './components/Recommendations';
import Schedule from './components/Schedule';
import AdminCamps from './components/AdminCamps';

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

      // If we just created a family and don't have one selected, select the newest one
      if (response.data.length > 0) {
        if (!selectedFamily) {
          setSelectedFamily(response.data[0]);
        } else {
          // Update the selected family with fresh data
          const updated = response.data.find(f => f.id === selectedFamily.id);
          if (updated) {
            setSelectedFamily(updated);
          } else {
            // If selected family was deleted, select the first one
            setSelectedFamily(response.data[response.data.length - 1]);
          }
        }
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

  const handleAddFamily = () => {
    setSelectedFamily(null);
    setCurrentView('profile');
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

          <div style={{ marginTop: '20px', display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            {families.length > 0 && (
              <div style={{ flex: 1, minWidth: '200px' }}>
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
            <button
              onClick={handleAddFamily}
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                color: '#667eea',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              + Add New Family
            </button>
          </div>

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
            <button
              className={currentView === 'admin' ? 'active' : ''}
              onClick={() => setCurrentView('admin')}
            >
              Admin: Camps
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
        {currentView === 'admin' && (
          <AdminCamps />
        )}
      </div>
    </div>
  );
}

export default App;
