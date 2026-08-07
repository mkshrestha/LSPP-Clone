import testimonialRepository from '../repositories/testimonialRepository.js';

class TestimonialService {
  async getAllTestimonials() {
    return testimonialRepository.findAll();
  }

  async getTestimonialById(id) {
    const testimonial = await testimonialRepository.findById(id);
    if (!testimonial) {
      throw new Error('Testimonial not found');
    }
    return testimonial;
  }

  async createTestimonial(data) {
    return testimonialRepository.create(data);
  }

  async updateTestimonial(id, data) {
    const testimonial = await testimonialRepository.update(id, data);
    if (!testimonial) {
      throw new Error('Testimonial not found');
    }
    return testimonial;
  }

  async deleteTestimonial(id) {
    const testimonial = await testimonialRepository.delete(id);
    if (!testimonial) {
      throw new Error('Testimonial not found');
    }
    return testimonial;
  }
}

export default new TestimonialService();
