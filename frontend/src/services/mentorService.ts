import api from '../api/axios';

export const mentorService = {
  async getAll() {
    const response = await api.get('/mentors');
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/mentors/${id}`);
    return response.data;
  },

  async create(formData: FormData) {
    const response = await api.post('/mentors', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async update(id: string, formData: FormData) {
    const response = await api.put(`/mentors/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/mentors/${id}`);
    return response.data;
  },
};
