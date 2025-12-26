import api from './api';

// Get content by page
export const getContentByPage = async (page) => {
  const response = await api.get(`/content/page/${page}`);
  return response.data;
};

// Get all content (Admin/Developer)
export const getAllContent = async (params = {}) => {
  const response = await api.get('/content/admin/all', { params });
  return response.data;
};

// Update content (Admin/Developer)
export const updateContent = async (id, contentData) => {
  const response = await api.put(`/content/${id}`, contentData);
  return response.data;
};

// Bulk update content (Admin/Developer)
export const bulkUpdateContent = async (updates) => {
  const response = await api.put('/content/bulk-update', { updates });
  return response.data;
};

// Toggle content visibility (Admin/Developer)
export const toggleContentVisibility = async (id) => {
  const response = await api.put(`/content/${id}/toggle-visibility`);
  return response.data;
};
