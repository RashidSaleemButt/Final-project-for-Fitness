import React, { useEffect, useState } from 'react';
import { getAllEnrollments } from '../../services/enrollmentService';

const EnrollmentsManagement = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await getAllEnrollments({ limit: 100 });
      setEnrollments(response.data || []);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading enrollments...</div>;

  return (
    <div>
      <div className="content-header">
        <h1>Enrollments Management</h1>
        <p>Track all course enrollments</p>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Course</th>
              <th>Enrolled Date</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment) => (
              <tr key={enrollment._id}>
                <td>{enrollment.user?.fullName || 'N/A'}</td>
                <td>{enrollment.course?.title || 'N/A'}</td>
                <td>{new Date(enrollment.enrollmentDate).toLocaleDateString()}</td>
                <td>{enrollment.progress}%</td>
                <td>
                  <span className={`badge ${enrollment.status}`}>
                    {enrollment.status}
                  </span>
                </td>
                <td>
                  <span className={`badge ${enrollment.paymentStatus}`}>
                    {enrollment.paymentStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnrollmentsManagement;
