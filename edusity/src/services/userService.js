import api from './api';

// Get all users (Admin/Developer)
export const getUsers = async (params = {}) => {
  const response = await api.get('/users', { params });
  return response.data;
};

// Get single user (Admin/Developer)
export const getUser = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// Update user (Admin/Developer)
export const updateUser = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

// Delete user (Developer)
export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

// Toggle user status (Admin/Developer)
export const toggleUserStatus = async (id) => {
  const response = await api.put(`/users/${id}/toggle-status`);
  return response.data;
};

// Update user role (Developer)
export const updateUserRole = async (id, role) => {
  const response = await api.put(`/users/${id}/role`, { role });
  return response.data;
};

// Get user statistics (Admin/Developer)
export const getUserStats = async () => {
  const response = await api.get('/users/stats/overview');
  return response.data;
};
