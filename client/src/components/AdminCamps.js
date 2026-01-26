import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function AdminCamps() {
  const [camps, setCamps] = useState([]);
  const [showAddCamp, setShowAddCamp] = useState(false);
  const [newCamp, setNewCamp] = useState({
    name: '',
    organization: '',
    description: '',
    address: '',
    city: 'Oakland',
    state: 'CA',
    latitude: 37.8044,
    longitude: -122.2712,
    website: '',
    phone: '',
    age_min: 5,
    age_max: 12,
    cost_per_week: '',
    activities: '',
    category: ''
  });
  const [message, setMessage] = useState('');

  const categories = [
    'Traditional Day Camp',
    'Science/STEM',
    'Nature/Wildlife',
    'Arts/Performance',
    'Visual Arts',
    'Sports',
    'Technology',
    'Outdoor Adventure',
    'Adventure',
    'Music'
  ];

  useEffect(() => {
    loadCamps();
  }, []);

  const loadCamps = async () => {
    try {
      const response = await axios.get(`${API_URL}/camps`);
      setCamps(response.data);
    } catch (error) {
      console.error('Error loading camps:', error);
    }
  };

  const handleAddCamp = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/camps`, newCamp);
      setMessage('Camp added successfully!');
      setNewCamp({
        name: '',
        organization: '',
        description: '',
        address: '',
        city: 'Oakland',
        state: 'CA',
        latitude: 37.8044,
        longitude: -122.2712,
        website: '',
        phone: '',
        age_min: 5,
        age_max: 12,
        cost_per_week: '',
        activities: '',
        category: ''
      });
      setShowAddCamp(false);
      loadCamps();

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error adding camp:', error);
      setMessage('Error adding camp');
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
          <div>
            <h2>Camp Management</h2>
            <p style={{ color: '#718096', marginTop: '8px' }}>
              Add and manage summer camps available in the system
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddCamp(!showAddCamp)}
          >
            {showAddCamp ? 'Cancel' : '+ Add New Camp'}
          </button>
        </div>

        {showAddCamp && (
          <form onSubmit={handleAddCamp} style={{ padding: '24px', background: '#f7fafc', borderRadius: '8px', marginTop: '20px' }}>
            <h3>Add New Camp</h3>

            <div style={{ marginTop: '20px' }}>
              <h4>Basic Information</h4>
              <div className="grid grid-2" style={{ marginTop: '12px' }}>
                <div>
                  <label>Camp Name *</label>
                  <input
                    type="text"
                    value={newCamp.name}
                    onChange={(e) => setNewCamp({ ...newCamp, name: e.target.value })}
                    required
                    placeholder="e.g., Oakland Summer Adventure Camp"
                  />
                </div>
                <div>
                  <label>Organization *</label>
                  <input
                    type="text"
                    value={newCamp.organization}
                    onChange={(e) => setNewCamp({ ...newCamp, organization: e.target.value })}
                    required
                    placeholder="e.g., Oakland Parks & Recreation"
                  />
                </div>
              </div>

              <div style={{ marginTop: '12px' }}>
                <label>Description *</label>
                <textarea
                  value={newCamp.description}
                  onChange={(e) => setNewCamp({ ...newCamp, description: e.target.value })}
                  required
                  rows="3"
                  placeholder="Brief description of the camp program..."
                />
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h4>Location</h4>
              <div className="grid grid-2" style={{ marginTop: '12px' }}>
                <div>
                  <label>Address *</label>
                  <input
                    type="text"
                    value={newCamp.address}
                    onChange={(e) => setNewCamp({ ...newCamp, address: e.target.value })}
                    required
                    placeholder="123 Main St, Oakland, CA"
                  />
                </div>
                <div>
                  <label>City</label>
                  <input
                    type="text"
                    value={newCamp.city}
                    onChange={(e) => setNewCamp({ ...newCamp, city: e.target.value })}
                  />
                </div>
                <div>
                  <label>Latitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={newCamp.latitude}
                    onChange={(e) => setNewCamp({ ...newCamp, latitude: parseFloat(e.target.value) })}
                    placeholder="37.8044"
                  />
                </div>
                <div>
                  <label>Longitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={newCamp.longitude}
                    onChange={(e) => setNewCamp({ ...newCamp, longitude: parseFloat(e.target.value) })}
                    placeholder="-122.2712"
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h4>Contact Information</h4>
              <div className="grid grid-2" style={{ marginTop: '12px' }}>
                <div>
                  <label>Website</label>
                  <input
                    type="url"
                    value={newCamp.website}
                    onChange={(e) => setNewCamp({ ...newCamp, website: e.target.value })}
                    placeholder="https://example.com"
                  />
                </div>
                <div>
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={newCamp.phone}
                    onChange={(e) => setNewCamp({ ...newCamp, phone: e.target.value })}
                    placeholder="510-555-1234"
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h4>Program Details</h4>
              <div className="grid grid-2" style={{ marginTop: '12px' }}>
                <div>
                  <label>Category *</label>
                  <select
                    value={newCamp.category}
                    onChange={(e) => setNewCamp({ ...newCamp, category: e.target.value })}
                    required
                  >
                    <option value="">Select a category...</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Cost per Week ($) *</label>
                  <input
                    type="number"
                    value={newCamp.cost_per_week}
                    onChange={(e) => setNewCamp({ ...newCamp, cost_per_week: parseInt(e.target.value) })}
                    required
                    min="0"
                    placeholder="350"
                  />
                </div>
                <div>
                  <label>Minimum Age *</label>
                  <input
                    type="number"
                    value={newCamp.age_min}
                    onChange={(e) => setNewCamp({ ...newCamp, age_min: parseInt(e.target.value) })}
                    required
                    min="4"
                    max="18"
                  />
                </div>
                <div>
                  <label>Maximum Age *</label>
                  <input
                    type="number"
                    value={newCamp.age_max}
                    onChange={(e) => setNewCamp({ ...newCamp, age_max: parseInt(e.target.value) })}
                    required
                    min="4"
                    max="18"
                  />
                </div>
              </div>

              <div style={{ marginTop: '12px' }}>
                <label>Activities (comma-separated) *</label>
                <input
                  type="text"
                  value={newCamp.activities}
                  onChange={(e) => setNewCamp({ ...newCamp, activities: e.target.value })}
                  required
                  placeholder="e.g., sports, swimming, arts, outdoor"
                />
                <small style={{ color: '#718096', fontSize: '12px' }}>
                  Enter activities separated by commas (used for search and matching)
                </small>
              </div>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary">
                Add Camp
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowAddCamp(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="card">
        <h3>Existing Camps ({camps.length})</h3>
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Ages</th>
                <th>Cost/Week</th>
                <th>Rating</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {camps.map(camp => (
                <tr key={camp.id}>
                  <td>
                    <strong>{camp.name}</strong>
                    <div style={{ fontSize: '12px', color: '#718096', marginTop: '4px' }}>
                      {camp.organization}
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-purple">{camp.category}</span>
                  </td>
                  <td>{camp.age_min}-{camp.age_max}</td>
                  <td><strong>${camp.cost_per_week}</strong></td>
                  <td>
                    {camp.avg_rating ? (
                      <div>
                        <span style={{ color: '#ed8936' }}>★ {camp.avg_rating.toFixed(1)}</span>
                        <div style={{ fontSize: '12px', color: '#718096' }}>
                          ({camp.num_reviews} reviews)
                        </div>
                      </div>
                    ) : (
                      <span style={{ color: '#a0aec0' }}>No reviews</span>
                    )}
                  </td>
                  <td style={{ fontSize: '12px', color: '#718096' }}>
                    {camp.city}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminCamps;
