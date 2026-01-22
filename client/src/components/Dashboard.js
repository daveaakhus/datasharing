import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Dashboard({ family, onViewChange }) {
  const [campers, setCampers] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [stats, setStats] = useState({
    totalCampers: 0,
    totalEnrollments: 0,
    totalCost: 0,
    upcomingWeeks: 0
  });

  useEffect(() => {
    if (family) {
      loadDashboardData();
    }
  }, [family]);

  const loadDashboardData = async () => {
    try {
      const campersRes = await axios.get(`${API_URL}/families/${family.id}/campers`);
      setCampers(campersRes.data);

      let allEnrollments = [];
      let totalCost = 0;

      for (const camper of campersRes.data) {
        const enrollRes = await axios.get(`${API_URL}/campers/${camper.id}/enrollments`);
        allEnrollments = [...allEnrollments, ...enrollRes.data];

        enrollRes.data.forEach(enrollment => {
          if (enrollment.status === 'enrolled') {
            totalCost += enrollment.cost_per_week || 0;
          }
        });
      }

      setEnrollments(allEnrollments);

      const upcomingEnrollments = allEnrollments.filter(e =>
        new Date(e.start_date) >= new Date() && e.status === 'enrolled'
      );

      setStats({
        totalCampers: campersRes.data.length,
        totalEnrollments: allEnrollments.filter(e => e.status === 'enrolled').length,
        totalCost: totalCost,
        upcomingWeeks: upcomingEnrollments.length
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  if (!family) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>No Family Selected</h3>
          <p>Please select or create a family to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Welcome, {family.name}!</h2>
        <p style={{ color: '#718096', marginTop: '8px' }}>
          Plan the perfect summer camp experience for your family
        </p>
      </div>

      <div className="grid grid-2">
        <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', fontSize: '16px', opacity: 0.9 }}>Total Campers</h3>
          <div style={{ fontSize: '48px', fontWeight: 'bold', marginTop: '12px' }}>
            {stats.totalCampers}
          </div>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', fontSize: '16px', opacity: 0.9 }}>Enrolled Weeks</h3>
          <div style={{ fontSize: '48px', fontWeight: 'bold', marginTop: '12px' }}>
            {stats.totalEnrollments}
          </div>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', fontSize: '16px', opacity: 0.9 }}>Upcoming Weeks</h3>
          <div style={{ fontSize: '48px', fontWeight: 'bold', marginTop: '12px' }}>
            {stats.upcomingWeeks}
          </div>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #f687b3 0%, #d53f8c 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', fontSize: '16px', opacity: 0.9 }}>Total Cost</h3>
          <div style={{ fontSize: '48px', fontWeight: 'bold', marginTop: '12px' }}>
            ${stats.totalCost}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Your Campers</h3>
        {campers.length === 0 ? (
          <div className="empty-state">
            <p>No campers added yet.</p>
            <button
              className="btn btn-primary"
              onClick={() => onViewChange('profile')}
              style={{ marginTop: '16px' }}
            >
              Add Campers
            </button>
          </div>
        ) : (
          <div className="grid grid-3">
            {campers.map(camper => (
              <div key={camper.id} style={{ padding: '16px', background: '#f7fafc', borderRadius: '8px' }}>
                <h4>{camper.first_name}</h4>
                <p style={{ color: '#718096', fontSize: '14px' }}>
                  Age: {camper.age} | Grade: {camper.grade}
                </p>
                {camper.interests && (
                  <div style={{ marginTop: '8px' }}>
                    {camper.interests.split(',').map(interest => (
                      <span key={interest} className="badge badge-blue">{interest.trim()}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
          <button className="btn btn-primary" onClick={() => onViewChange('browse')}>
            Browse Camps
          </button>
          <button className="btn btn-secondary" onClick={() => onViewChange('recommendations')}>
            View Recommendations
          </button>
          <button className="btn btn-primary" onClick={() => onViewChange('schedule')}>
            Manage Schedule
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
