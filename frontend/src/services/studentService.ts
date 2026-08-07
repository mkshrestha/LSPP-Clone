import api from '../api/axios';

export const studentService = {
  async getAll() {
    const response = await api.get('/students');
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },

  async create(formData: FormData) {
    const response = await api.post('/students', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async update(id: string, formData: FormData) {
    const response = await api.put(`/students/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  },
};
