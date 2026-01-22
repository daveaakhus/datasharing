import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Recommendations({ family }) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [campers, setCampers] = useState([]);

  useEffect(() => {
    if (family) {
      loadRecommendations();
      loadCampers();
    }
  }, [family]);

  const loadRecommendations = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/families/${family.id}/recommendations`);
      setRecommendations(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading recommendations:', error);
      setLoading(false);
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

  const getScoreClass = (score) => {
    if (score >= 70) return 'score-high';
    if (score >= 50) return 'score-medium';
    return 'score-low';
  };

  const getScoreLabel = (score) => {
    if (score >= 70) return 'Excellent Match';
    if (score >= 50) return 'Good Match';
    return 'Fair Match';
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

  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <h3>Analyzing camps and generating recommendations...</h3>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Recommended Camps for {family.name}</h2>
        <p style={{ color: '#718096', marginTop: '8px' }}>
          Based on your budget, location, camper ages, interests, and camp reviews
        </p>

        <div className="alert alert-info" style={{ marginTop: '16px' }}>
          <strong>How We Score:</strong> We consider distance from home (30%), cost vs budget (25%),
          camp ratings (20%), age appropriateness (15%), and interest matching (10%)
        </div>
      </div>

      <div className="grid grid-2">
        {recommendations.slice(0, 10).map(camp => (
          <div key={camp.id} className="card">
            <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
              <div className={`score-badge ${getScoreClass(camp.recommendation_score)}`}>
                {camp.recommendation_score}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                  <div>
                    <h3 style={{ marginBottom: '4px' }}>{camp.name}</h3>
                    <span className="badge badge-green">{getScoreLabel(camp.recommendation_score)}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
                      ${camp.cost_per_week}
                    </div>
                    <div style={{ fontSize: '12px', color: '#718096' }}>per week</div>
                  </div>
                </div>

                <span className="badge badge-purple">{camp.category}</span>

                <p style={{ color: '#718096', marginTop: '12px', fontSize: '14px' }}>
                  {camp.description}
                </p>

                <div style={{ marginTop: '12px' }}>
                  <strong style={{ fontSize: '14px', color: '#2d3748' }}>Why we recommend this:</strong>
                  <ul style={{ marginTop: '8px', marginLeft: '20px', color: '#4a5568', fontSize: '14px' }}>
                    {camp.reasons.map((reason, idx) => (
                      <li key={idx} style={{ marginBottom: '4px' }}>{reason}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#ed8936' }}>
                          {camp.avg_rating ? camp.avg_rating.toFixed(1) : 'N/A'}
                        </span>
                        <span style={{ marginLeft: '4px', color: '#ed8936' }}>★</span>
                      </div>
                      <span style={{ color: '#718096', fontSize: '14px' }}>
                        ({camp.num_reviews} reviews)
                      </span>
                    </div>

                    <div style={{ fontSize: '14px', color: '#718096' }}>
                      Ages {camp.age_min}-{camp.age_max}
                    </div>
                  </div>
                </div>

                {camp.activities && (
                  <div style={{ marginTop: '12px' }}>
                    {camp.activities.split(',').slice(0, 5).map(activity => (
                      <span key={activity} className="badge badge-blue">{activity.trim()}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {recommendations.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <h3>No Recommendations Available</h3>
            <p>Please add campers and set your preferences to get personalized recommendations.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Recommendations;
