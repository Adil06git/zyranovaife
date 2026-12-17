import api from './api';

export const loginAdmin = async (credentials) => {
  const response = await api.post('/admin/login', credentials);
  return response.data;
};

export const fetchAdminProfile = async () => {
  const response = await api.get('/admin/profile');
  return response.data;
};

export const fetchAdminOverview = async () => {
  const response = await api.get('/admin/overview');
  return response.data;
};
