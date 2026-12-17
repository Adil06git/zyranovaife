import api from './api';

export const fetchProjects = async (params = {}) => {
  const response = await api.get('/projects', { params });
  return response.data;
};

export const fetchProjectBySlug = async (slug) => {
  const response = await api.get(`/projects/${slug}`);
  return response.data;
};

export const fetchAllProjectsAdmin = async () => {
  const response = await api.get('/projects/admin/list');
  return response.data;
};

export const createProject = async (payload) => {
  const response = await api.post('/projects', payload);
  return response.data;
};

export const updateProject = async (id, payload) => {
  const response = await api.put(`/projects/${id}`, payload);
  return response.data;
};

export const deleteProject = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};
