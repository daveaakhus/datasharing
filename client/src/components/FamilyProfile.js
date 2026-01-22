import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function FamilyProfile({ family, onUpdate }) {
  const [campers, setCampers] = useState([]);
  const [showAddCamper, setShowAddCamper] = useState(false);
  const [newCamper, setNewCamper] = useState({
    first_name: '',
    age: '',
    grade: '',
    interests: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (family) {
      loadCampers();
    }
  }, [family]);

  const loadCampers = async () => {
    try {
      const response = await axios.get(`${API_URL}/families/${family.id}/campers`);
      setCampers(response.data);
    } catch (error) {
      console.error('Error loading campers:', error);
    }
  };

  const handleAddCamper = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/campers`, {
        ...newCamper,
        family_id: family.id
      });

      setMessage('Camper added successfully!');
      setNewCamper({ first_name: '', age: '', grade: '', interests: '' });
      setShowAddCamper(false);
      loadCampers();

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error adding camper:', error);
      setMessage('Error adding camper');
    }
  };

  if (!family) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>No Family Selected</h3>
        </div>
      </div>
    );
  }

  return (
    <div>
      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <div className="card">
        <h2>Family Profile</h2>
        <div className="grid grid-2" style={{ marginTop: '20px' }}>
          <div>
            <label>Family Name</label>
            <input type="text" value={family.name} disabled />
          </div>
          <div>
            <label>City</label>
            <input type="text" value={family.city || 'Oakland'} disabled />
          </div>
          <div>
            <label>Max Drive Time (minutes)</label>
            <input type="number" value={family.max_drive_time || 30} disabled />
          </div>
          <div>
            <label>Weekly Budget</label>
            <input type="text" value={`$${family.budget_per_week || 'Not set'}`} disabled />
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Campers</h3>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddCamper(!showAddCamper)}
          >
            {showAddCamper ? 'Cancel' : '+ Add Camper'}
          </button>
        </div>

        {showAddCamper && (
          <form onSubmit={handleAddCamper} style={{ marginBottom: '24px', padding: '20px', background: '#f7fafc', borderRadius: '8px' }}>
            <h4>Add New Camper</h4>
            <div className="grid grid-2" style={{ marginTop: '16px' }}>
              <div>
                <label>First Name *</label>
                <input
                  type="text"
                  value={newCamper.first_name}
                  onChange={(e) => setNewCamper({ ...newCamper, first_name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label>Age *</label>
                <input
                  type="number"
                  value={newCamper.age}
                  onChange={(e) => setNewCamper({ ...newCamper, age: e.target.value })}
                  required
                  min="4"
                  max="18"
                />
              </div>
              <div>
                <label>Grade</label>
                <input
                  type="number"
                  value={newCamper.grade}
                  onChange={(e) => setNewCamper({ ...newCamper, grade: e.target.value })}
                  min="0"
                  max="12"
                />
              </div>
              <div>
                <label>Interests (comma-separated)</label>
                <input
                  type="text"
                  value={newCamper.interests}
                  onChange={(e) => setNewCamper({ ...newCamper, interests: e.target.value })}
                  placeholder="e.g., sports, arts, science"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '12px' }}>
              Add Camper
            </button>
          </form>
        )}

        {campers.length === 0 ? (
          <div className="empty-state">
            <p>No campers added yet. Add your first camper to get started!</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {campers.map(camper => (
              <div key={camper.id} className="card" style={{ margin: 0 }}>
                <h4>{camper.first_name}</h4>
                <div style={{ marginTop: '12px' }}>
                  <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>
                    <strong>Age:</strong> {camper.age} years old
                  </p>
                  <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>
                    <strong>Grade:</strong> {camper.grade || 'Not specified'}
                  </p>
                  {camper.interests && (
                    <div style={{ marginTop: '12px' }}>
                      <strong style={{ fontSize: '14px', color: '#2d3748' }}>Interests:</strong>
                      <div style={{ marginTop: '8px' }}>
                        {camper.interests.split(',').map(interest => (
                          <span key={interest} className="badge badge-purple">
                            {interest.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FamilyProfile;
