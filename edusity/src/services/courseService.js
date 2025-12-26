import api from './api';

// Get all courses
export const getCourses = async (params = {}) => {
  const response = await api.get('/courses', { params });
  return response.data;
};

// Get single course
export const getCourse = async (id) => {
  const response = await api.get(`/courses/${id}`);
  return response.data;
};

// Get featured courses
export const getFeaturedCourses = async () => {
  const response = await api.get('/courses/featured/list');
  return response.data;
};

// Get course categories
export const getCourseCategories = async () => {
  const response = await api.get('/courses/categories/list');
  return response.data;
};

// Create course (Admin/Developer)
export const createCourse = async (courseData) => {
  const response = await api.post('/courses', courseData);
  return response.data;
};

// Update course (Admin/Developer)
export const updateCourse = async (id, courseData) => {
  const response = await api.put(`/courses/${id}`, courseData);
  return response.data;
};

// Delete course (Admin/Developer)
export const deleteCourse = async (id) => {
  const response = await api.delete(`/courses/${id}`);
  return response.data;
};
