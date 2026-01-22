import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Schedule({ family }) {
  const [schedule, setSchedule] = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (family) {
      loadSchedule();
      loadConflicts();
    }
  }, [family]);

  const loadSchedule = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/families/${family.id}/schedule`);
      setSchedule(response.data.schedule);
      setTotalCost(response.data.total_cost);
      setLoading(false);
    } catch (error) {
      console.error('Error loading schedule:', error);
      setLoading(false);
    }
  };

  const loadConflicts = async () => {
    try {
      const response = await axios.get(`${API_URL}/families/${family.id}/conflicts`);
      setConflicts(response.data);
    } catch (error) {
      console.error('Error loading conflicts:', error);
    }
  };

  const updateEnrollmentStatus = async (enrollmentId, newStatus) => {
    try {
      await axios.put(`${API_URL}/enrollments/${enrollmentId}`, {
        status: newStatus
      });
      loadSchedule();
      loadConflicts();
    } catch (error) {
      console.error('Error updating enrollment:', error);
    }
  };

  const deleteEnrollment = async (enrollmentId) => {
    if (window.confirm('Are you sure you want to remove this enrollment?')) {
      try {
        await axios.delete(`${API_URL}/enrollments/${enrollmentId}`);
        loadSchedule();
        loadConflicts();
      } catch (error) {
        console.error('Error deleting enrollment:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'enrolled': return 'badge-green';
      case 'interested': return 'badge-yellow';
      case 'waitlist': return 'badge-blue';
      default: return 'badge-blue';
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

  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <h3>Loading schedule...</h3>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Summer Camp Schedule 2026</h2>
        <p style={{ color: '#718096', marginTop: '8px' }}>
          Manage your family's summer camp enrollments and track costs
        </p>

        {conflicts.length > 0 && (
          <div className="alert alert-error" style={{ marginTop: '16px' }}>
            <strong>Schedule Conflicts Detected!</strong> You have {conflicts.length} scheduling conflict(s).
            Please review and resolve them below.
          </div>
        )}

        <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
          <div style={{ padding: '16px', background: '#f7fafc', borderRadius: '8px', flex: 1, minWidth: '200px' }}>
            <div style={{ fontSize: '14px', color: '#718096', marginBottom: '4px' }}>Total Enrolled Weeks</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#667eea' }}>
              {schedule.reduce((sum, s) => sum + s.enrollments.filter(e => e.status === 'enrolled').length, 0)}
            </div>
          </div>

          <div style={{ padding: '16px', background: '#f7fafc', borderRadius: '8px', flex: 1, minWidth: '200px' }}>
            <div style={{ fontSize: '14px', color: '#718096', marginBottom: '4px' }}>Total Cost</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#48bb78' }}>
              ${totalCost}
            </div>
          </div>

          {family.budget_per_week && (
            <div style={{ padding: '16px', background: '#f7fafc', borderRadius: '8px', flex: 1, minWidth: '200px' }}>
              <div style={{ fontSize: '14px', color: '#718096', marginBottom: '4px' }}>vs. Budget</div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: totalCost > (family.budget_per_week * 8) ? '#f56565' : '#48bb78' }}>
                {totalCost <= (family.budget_per_week * 8) ? 'Under' : 'Over'}
              </div>
            </div>
          )}
        </div>
      </div>

      {conflicts.length > 0 && (
        <div className="card" style={{ background: '#fff5f5', borderLeft: '4px solid #f56565' }}>
          <h3 style={{ color: '#c53030' }}>Scheduling Conflicts</h3>
          {conflicts.map((conflict, idx) => (
            <div key={idx} style={{ marginTop: '12px', padding: '12px', background: 'white', borderRadius: '6px' }}>
              <strong>{conflict.camper.first_name}</strong> has overlapping enrollments:
              <div style={{ marginTop: '8px', marginLeft: '16px' }}>
                <div>• {conflict.camp1} ({conflict.dates1})</div>
                <div>• {conflict.camp2} ({conflict.dates2})</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {schedule.map((camperSchedule) => (
        <div key={camperSchedule.camper.id} className="card">
          <h3>{camperSchedule.camper.first_name}'s Schedule</h3>
          <div style={{ marginTop: '8px', marginBottom: '16px', color: '#718096' }}>
            Age: {camperSchedule.camper.age} | Grade: {camperSchedule.camper.grade}
          </div>

          {camperSchedule.enrollments.length === 0 ? (
            <div className="empty-state">
              <p>No camps added yet. Browse camps to add them to the schedule.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Camp</th>
                    <th>Session</th>
                    <th>Dates</th>
                    <th>Cost</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {camperSchedule.enrollments.map(enrollment => (
                    <tr key={enrollment.id}>
                      <td>
                        <strong>{enrollment.camp_name}</strong>
                        <div style={{ fontSize: '12px', color: '#718096', marginTop: '4px' }}>
                          {enrollment.address}
                        </div>
                      </td>
                      <td>{enrollment.session_name}</td>
                      <td>
                        {new Date(enrollment.start_date).toLocaleDateString()} -
                        {new Date(enrollment.end_date).toLocaleDateString()}
                      </td>
                      <td>
                        <strong>${enrollment.cost_per_week}</strong>
                      </td>
                      <td>
                        <span className={`badge ${getStatusColor(enrollment.status)}`}>
                          {enrollment.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {enrollment.status !== 'enrolled' && (
                            <button
                              className="btn btn-secondary"
                              onClick={() => updateEnrollmentStatus(enrollment.id, 'enrolled')}
                              style={{ padding: '6px 12px', fontSize: '12px' }}
                            >
                              Enroll
                            </button>
                          )}
                          {enrollment.status === 'enrolled' && (
                            <button
                              className="btn btn-primary"
                              onClick={() => updateEnrollmentStatus(enrollment.id, 'interested')}
                              style={{ padding: '6px 12px', fontSize: '12px' }}
                            >
                              Unenroll
                            </button>
                          )}
                          <button
                            className="btn btn-danger"
                            onClick={() => deleteEnrollment(enrollment.id)}
                            style={{ padding: '6px 12px', fontSize: '12px' }}
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}

      {schedule.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <h3>No Schedule Data</h3>
            <p>Add campers and browse camps to start building your summer schedule.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Schedule;
