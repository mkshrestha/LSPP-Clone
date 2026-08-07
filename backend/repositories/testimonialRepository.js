import BaseRepository from './baseRepository.js';
import Testimonial from '../models/Testimonial.js';

class TestimonialRepository extends BaseRepository {
  constructor() {
    super(Testimonial);
  }
}

export default new TestimonialRepository();
