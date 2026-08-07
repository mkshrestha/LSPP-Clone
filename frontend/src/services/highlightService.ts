import api from '../api/axios';

export const highlightService = {
  async getAll() {
    const response = await api.get('/highlights');
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/highlights/${id}`);
    return response.data;
  },

  async create(formData: FormData) {
    const response = await api.post('/highlights', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async update(id: string, formData: FormData) {
    const response = await api.put(`/highlights/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/highlights/${id}`);
    return response.data;
  },
};
