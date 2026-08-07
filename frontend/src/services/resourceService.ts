import api from '../api/axios';

export const resourceService = {
  async getAll() {
    const response = await api.get('/resources');
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/resources/${id}`);
    return response.data;
  },

  async create(formData: FormData) {
    const response = await api.post('/resources', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async update(id: string, formData: FormData) {
    const response = await api.put(`/resources/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/resources/${id}`);
    return response.data;
  },
};
