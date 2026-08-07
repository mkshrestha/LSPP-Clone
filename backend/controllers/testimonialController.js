import testimonialService from '../services/testimonialService.js';

export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await testimonialService.getAllTestimonials();
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTestimonialById = async (req, res) => {
  try {
    const testimonial = await testimonialService.getTestimonialById(req.params.id);
    res.json(testimonial);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createTestimonial = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.avatar = `/uploads/${req.file.filename}`;
    }
    const testimonial = await testimonialService.createTestimonial(data);
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTestimonial = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.avatar = `/uploads/${req.file.filename}`;
    }
    const testimonial = await testimonialService.updateTestimonial(req.params.id, data);
    res.json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTestimonial = async (req, res) => {
  try {
    await testimonialService.deleteTestimonial(req.params.id);
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
