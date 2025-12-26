import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getMyEnrollments } from '../../services/enrollmentService';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await getMyEnrollments();
      setEnrollments(response.data || []);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.fullName}!</h1>
        <p>Track your learning progress and manage your courses</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{enrollments.length}</h3>
          <p>Enrolled Courses</p>
        </div>
        <div className="stat-card">
          <h3>{enrollments.filter(e => e.status === 'completed').length}</h3>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <h3>{enrollments.filter(e => e.status === 'active').length}</h3>
          <p>In Progress</p>
        </div>
      </div>

      <div className="dashboard-content">
        <h2>My Courses</h2>
        {loading ? (
          <p>Loading...</p>
        ) : enrollments.length === 0 ? (
          <div className="empty-state">
            <p>You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="btn-primary">Browse Courses</Link>
          </div>
        ) : (
          <div className="courses-grid">
            {enrollments.map((enrollment) => (
              <div key={enrollment._id} className="course-card">
                <img 
                  src={enrollment.course?.image || '/placeholder-course.jpg'} 
                  alt={enrollment.course?.title} 
                />
                <div className="course-info">
                  <h3>{enrollment.course?.title}</h3>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${enrollment.progress}%` }}
                    ></div>
                  </div>
                  <p>{enrollment.progress}% Complete</p>
                  <span className={`status-badge ${enrollment.status}`}>
                    {enrollment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {(user?.role === 'admin' || user?.role === 'developer') && (
        <div className="admin-section">
          <h2>Admin Tools</h2>
          <Link to="/admin" className="btn-admin">Go to Admin Panel</Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
