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
  const [familyData, setFamilyData] = useState({
    name: '',
    address: '',
    city: 'Oakland',
    state: 'CA',
    zip_code: '',
    latitude: 37.8044,
    longitude: -122.2712,
    max_drive_time: 30,
    budget_per_week: ''
  });
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (family) {
      setFamilyData({
        name: family.name || '',
        address: family.address || '',
        city: family.city || 'Oakland',
        state: family.state || 'CA',
        zip_code: family.zip_code || '',
        latitude: family.latitude || 37.8044,
        longitude: family.longitude || -122.2712,
        max_drive_time: family.max_drive_time || 30,
        budget_per_week: family.budget_per_week || ''
      });
      loadCampers();
      setIsEditing(false);
    } else {
      // Reset form for new family
      setFamilyData({
        name: '',
        address: '',
        city: 'Oakland',
        state: 'CA',
        zip_code: '',
        latitude: 37.8044,
        longitude: -122.2712,
        max_drive_time: 30,
        budget_per_week: ''
      });
      setCampers([]);
      setIsEditing(true);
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

  const handleSaveFamily = async (e) => {
    e.preventDefault();
    try {
      // Clean up data - convert empty strings to null for numeric fields
      const cleanedData = {
        ...familyData,
        max_drive_time: familyData.max_drive_time || null,
        budget_per_week: familyData.budget_per_week || null,
        latitude: familyData.latitude || null,
        longitude: familyData.longitude || null,
        zip_code: familyData.zip_code || null
      };

      if (family) {
        // Update existing family
        await axios.put(`${API_URL}/families/${family.id}`, cleanedData);
        setMessage('Family updated successfully!');
        setIsEditing(false);
      } else {
        // Create new family
        const response = await axios.post(`${API_URL}/families`, cleanedData);
        setMessage('Family created successfully!');
      }

      // Refresh the families list
      if (onUpdate) {
        onUpdate();
      }

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error saving family:', error);
      setMessage('Error saving family: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleAddCamper = async (e) => {
    e.preventDefault();

    if (!family) {
      setMessage('Please save the family first before adding campers.');
      return;
    }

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

  return (
    <div>
      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>{family ? 'Family Profile' : 'Add New Family'}</h2>
          {family && !isEditing && (
            <button
              className="btn btn-primary"
              onClick={() => setIsEditing(true)}
            >
              Edit Family Info
            </button>
          )}
        </div>

        <form onSubmit={handleSaveFamily}>
          <div className="grid grid-2" style={{ marginTop: '20px' }}>
            <div>
              <label>Family Name *</label>
              <input
                type="text"
                value={familyData.name}
                onChange={(e) => setFamilyData({ ...familyData, name: e.target.value })}
                disabled={!isEditing && family}
                required
              />
            </div>
            <div>
              <label>Address</label>
              <input
                type="text"
                value={familyData.address}
                onChange={(e) => setFamilyData({ ...familyData, address: e.target.value })}
                disabled={!isEditing && family}
                placeholder="123 Main St, Oakland, CA"
              />
            </div>
            <div>
              <label>City</label>
              <input
                type="text"
                value={familyData.city}
                onChange={(e) => setFamilyData({ ...familyData, city: e.target.value })}
                disabled={!isEditing && family}
              />
            </div>
            <div>
              <label>State</label>
              <input
                type="text"
                value={familyData.state}
                onChange={(e) => setFamilyData({ ...familyData, state: e.target.value })}
                disabled={!isEditing && family}
                maxLength="2"
              />
            </div>
            <div>
              <label>Max Drive Time (minutes)</label>
              <input
                type="number"
                value={familyData.max_drive_time}
                onChange={(e) => setFamilyData({ ...familyData, max_drive_time: e.target.value })}
                disabled={!isEditing && family}
                min="1"
              />
            </div>
            <div>
              <label>Weekly Budget ($)</label>
              <input
                type="number"
                value={familyData.budget_per_week}
                onChange={(e) => setFamilyData({ ...familyData, budget_per_week: e.target.value })}
                disabled={!isEditing && family}
                placeholder="500"
                min="0"
              />
            </div>
          </div>

          {(isEditing || !family) && (
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary">
                {family ? 'Save Changes' : 'Create Family'}
              </button>
              {family && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setIsEditing(false);
                    // Reset to original values
                    setFamilyData({
                      name: family.name || '',
                      address: family.address || '',
                      city: family.city || 'Oakland',
                      state: family.state || 'CA',
                      zip_code: family.zip_code || '',
                      latitude: family.latitude || 37.8044,
                      longitude: family.longitude || -122.2712,
                      max_drive_time: family.max_drive_time || 30,
                      budget_per_week: family.budget_per_week || ''
                    });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          )}
        </form>
      </div>

      {family && (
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
      )}
    </div>
  );
}

export default FamilyProfile;
