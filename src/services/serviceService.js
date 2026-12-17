import api from './api';

export const fetchServices = async (params = {}) => {
  const response = await api.get('/services', { params });
  return response.data;
};

export const fetchServiceBySlug = async (slug) => {
  const response = await api.get(`/services/${slug}`);
  return response.data;
};

export const fetchAllServicesAdmin = async () => {
  const response = await api.get('/services/admin/list');
  return response.data;
};

export const createService = async (payload) => {
  const response = await api.post('/services', payload);
  return response.data;
};

export const updateService = async (id, payload) => {
  const response = await api.put(`/services/${id}`, payload);
  return response.data;
};

export const deleteService = async (id) => {
  const response = await api.delete(`/services/${id}`);
  return response.data;
};
