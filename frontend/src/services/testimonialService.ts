import api from '../api/axios';

export const testimonialService = {
  async getAll() {
    const response = await api.get('/testimonials');
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/testimonials/${id}`);
    return response.data;
  },

  async create(formData: FormData) {
    const response = await api.post('/testimonials', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async update(id: string, formData: FormData) {
    const response = await api.put(`/testimonials/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/testimonials/${id}`);
    return response.data;
  },
};
