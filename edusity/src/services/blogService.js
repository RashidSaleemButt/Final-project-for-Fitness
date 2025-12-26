import api from './api';

// Get all blogs
export const getBlogs = async (params = {}) => {
  const response = await api.get('/blogs', { params });
  return response.data;
};

// Get single blog
export const getBlog = async (id) => {
  const response = await api.get(`/blogs/${id}`);
  return response.data;
};

// Get featured blogs
export const getFeaturedBlogs = async () => {
  const response = await api.get('/blogs/featured/list');
  return response.data;
};

// Get blog categories
export const getBlogCategories = async () => {
  const response = await api.get('/blogs/categories/list');
  return response.data;
};

// Create blog (Admin/Developer)
export const createBlog = async (blogData) => {
  const response = await api.post('/blogs', blogData);
  return response.data;
};

// Update blog (Admin/Developer)
export const updateBlog = async (id, blogData) => {
  const response = await api.put(`/blogs/${id}`, blogData);
  return response.data;
};

// Delete blog (Admin/Developer)
export const deleteBlog = async (id) => {
  const response = await api.delete(`/blogs/${id}`);
  return response.data;
};
