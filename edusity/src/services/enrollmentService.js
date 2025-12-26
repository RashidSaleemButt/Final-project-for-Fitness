import api from './api';

// Enroll in a course
export const enrollInCourse = async (enrollmentData) => {
  const response = await api.post('/enrollments', enrollmentData);
  return response.data;
};

// Get my enrollments
export const getMyEnrollments = async () => {
  const response = await api.get('/enrollments/my-enrollments');
  return response.data;
};

// Get single enrollment
export const getEnrollment = async (id) => {
  const response = await api.get(`/enrollments/${id}`);
  return response.data;
};

// Update enrollment progress
export const updateEnrollmentProgress = async (id, progressData) => {
  const response = await api.put(`/enrollments/${id}/progress`, progressData);
  return response.data;
};

// Delete enrollment
export const deleteEnrollment = async (id) => {
  const response = await api.delete(`/enrollments/${id}`);
  return response.data;
};

// Get all enrollments (Admin/Developer)
export const getAllEnrollments = async (params = {}) => {
  const response = await api.get('/enrollments', { params });
  return response.data;
};

// Get enrollment statistics (Admin/Developer)
export const getEnrollmentStats = async () => {
  const response = await api.get('/enrollments/stats/overview');
  return response.data;
};
