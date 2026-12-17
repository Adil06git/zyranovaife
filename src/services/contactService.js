import api from './api';

export const submitContactInquiry = async (payload) => {
  const response = await api.post('/contacts', payload);
  return response.data;
};

export const fetchContactInquiries = async (params = {}) => {
  const response = await api.get('/contacts', { params });
  return response.data;
};

export const updateContactInquiryStatus = async (id, status) => {
  const response = await api.patch(`/contacts/${id}/status`, { status });
  return response.data;
};
