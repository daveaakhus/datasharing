import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function CampBrowser({ family }) {
  const [camps, setCamps] = useState([]);
  const [filteredCamps, setFilteredCamps] = useState([]);
  const [selectedCamp, setSelectedCamp] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [campers, setCampers] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    maxCost: '',
    activities: ''
  });

  useEffect(() => {
    loadCamps();
    if (family) {
      loadCampers();
    }
  }, [family]);

  useEffect(() => {
    applyFilters();
  }, [camps, filters]);

  const loadCamps = async () => {
    try {
      const response = await axios.get(`${API_URL}/camps`);
      setCamps(response.data);
      setFilteredCamps(response.data);
    } catch (error) {
      console.error('Error loading camps:', error);
    }
  };

  const loadCampers = async () => {
    try {
      const response = await axios.get(`${API_URL}/families/${family.id}/campers`);
      setCampers(response.data);
    } catch (error) {
      console.error('Error loading campers:', error);
    }
  };

  const loadCampDetails = async (camp) => {
    setSelectedCamp(camp);
    try {
      const [sessionsRes, reviewsRes] = await Promise.all([
        axios.get(`${API_URL}/camps/${camp.id}/sessions`),
        axios.get(`${API_URL}/camps/${camp.id}/reviews`)
      ]);
      setSessions(sessionsRes.data);
      setReviews(reviewsRes.data);
    } catch (error) {
      console.error('Error loading camp details:', error);
    }
  };

  const applyFilters = () => {
    let filtered = [...camps];

    if (filters.category) {
      filtered = filtered.filter(camp => camp.category === filters.category);
    }

    if (filters.maxCost) {
      filtered = filtered.filter(camp => camp.cost_per_week <= parseInt(filters.maxCost));
    }

    if (filters.activities) {
      filtered = filtered.filter(camp =>
        camp.activities && camp.activities.toLowerCase().includes(filters.activities.toLowerCase())
      );
    }

    setFilteredCamps(filtered);
  };

  const handleEnroll = async (sessionId, camperId) => {
    try {
      await axios.post(`${API_URL}/enrollments`, {
        camper_id: camperId,
        camp_session_id: sessionId,
        status: 'interested'
      });
      alert('Added to interested list!');
    } catch (error) {
      console.error('Error enrolling:', error);
      alert('Error adding enrollment');
    }
  };

  const categories = [...new Set(camps.map(camp => camp.category))];

  return (
    <div>
      <div className="card">
        <h2>Browse Summer Camps</h2>
        <p style={{ color: '#718096', marginTop: '8px' }}>
          Explore {camps.length} amazing summer camps in Oakland, CA
        </p>

        <div className="grid grid-3" style={{ marginTop: '20px' }}>
          <div>
            <label>Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Max Cost per Week</label>
            <input
              type="number"
              value={filters.maxCost}
              onChange={(e) => setFilters({ ...filters, maxCost: e.target.value })}
              placeholder="No limit"
            />
          </div>
          <div>
            <label>Activity Search</label>
            <input
              type="text"
              value={filters.activities}
              onChange={(e) => setFilters({ ...filters, activities: e.target.value })}
              placeholder="e.g., swimming, arts"
            />
          </div>
        </div>

        <div style={{ marginTop: '16px', color: '#718096' }}>
          Showing {filteredCamps.length} camps
        </div>
      </div>

      <div className="grid grid-2">
        {filteredCamps.map(camp => (
          <div key={camp.id} className="card" style={{ cursor: 'pointer' }} onClick={() => loadCampDetails(camp)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '8px' }}>{camp.name}</h3>
                <span className="badge badge-purple">{camp.category}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
                  ${camp.cost_per_week}
                </div>
                <div style={{ fontSize: '12px', color: '#718096' }}>per week</div>
              </div>
            </div>

            <p style={{ color: '#718096', marginTop: '12px', fontSize: '14px' }}>
              {camp.description}
            </p>

            <div style={{ marginTop: '12px' }}>
              <div style={{ fontSize: '14px', color: '#4a5568', marginBottom: '4px' }}>
                <strong>Ages:</strong> {camp.age_min}-{camp.age_max}
              </div>
              <div style={{ fontSize: '14px', color: '#4a5568', marginBottom: '4px' }}>
                <strong>Location:</strong> {camp.address}
              </div>
            </div>

            {camp.activities && (
              <div style={{ marginTop: '12px' }}>
                {camp.activities.split(',').slice(0, 4).map(activity => (
                  <span key={activity} className="badge badge-blue">{activity.trim()}</span>
                ))}
              </div>
            )}

            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#ed8936' }}>
                  {camp.avg_rating ? camp.avg_rating.toFixed(1) : 'N/A'}
                </span>
                <span style={{ marginLeft: '4px', color: '#ed8936' }}>★</span>
              </div>
              <span style={{ color: '#718096', fontSize: '14px' }}>
                ({camp.num_reviews} reviews)
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedCamp && (
        <div className="modal" onClick={() => setSelectedCamp(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedCamp.name}</h2>
              <button className="modal-close" onClick={() => setSelectedCamp(null)}>&times;</button>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <span className="badge badge-purple">{selectedCamp.category}</span>
              <div style={{ marginTop: '12px', color: '#718096' }}>
                {selectedCamp.description}
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h3>Details</h3>
              <div style={{ marginTop: '12px' }}>
                <p><strong>Organization:</strong> {selectedCamp.organization}</p>
                <p><strong>Address:</strong> {selectedCamp.address}</p>
                <p><strong>Phone:</strong> {selectedCamp.phone}</p>
                <p><strong>Ages:</strong> {selectedCamp.age_min}-{selectedCamp.age_max} years</p>
                <p><strong>Cost:</strong> ${selectedCamp.cost_per_week} per week</p>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h3>Available Sessions (Summer 2026)</h3>
              <div style={{ maxHeight: '200px', overflowY: 'auto', marginTop: '12px' }}>
                {sessions.map(session => (
                  <div key={session.id} style={{ padding: '12px', background: '#f7fafc', borderRadius: '6px', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong>{session.name}</strong>
                        <div style={{ fontSize: '14px', color: '#718096', marginTop: '4px' }}>
                          {new Date(session.start_date).toLocaleDateString()} - {new Date(session.end_date).toLocaleDateString()}
                        </div>
                      </div>
                      {campers.length > 0 && (
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              handleEnroll(session.id, parseInt(e.target.value));
                              e.target.value = '';
                            }
                          }}
                          style={{ width: 'auto', marginBottom: 0 }}
                        >
                          <option value="">Add to List</option>
                          {campers.map(camper => (
                            <option key={camper.id} value={camper.id}>
                              {camper.first_name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {reviews.length > 0 && (
              <div>
                <h3>Reviews</h3>
                <div style={{ maxHeight: '200px', overflowY: 'auto', marginTop: '12px' }}>
                  {reviews.map(review => (
                    <div key={review.id} style={{ padding: '12px', background: '#f7fafc', borderRadius: '6px', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ color: '#ed8936', fontWeight: 'bold' }}>
                          {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                        </span>
                        <span style={{ marginLeft: '8px', fontSize: '12px', color: '#718096' }}>
                          ({review.year})
                        </span>
                      </div>
                      <p style={{ fontSize: '14px', color: '#4a5568' }}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CampBrowser;
