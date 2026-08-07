import mentorRepository from '../repositories/mentorRepository.js';

class MentorService {
  async getAllMentors() {
    return mentorRepository.findAll();
  }

  async getMentorById(id) {
    const mentor = await mentorRepository.findById(id);
    if (!mentor) {
      throw new Error('Mentor not found');
    }
    return mentor;
  }

  async createMentor(data) {
    return mentorRepository.create(data);
  }

  async updateMentor(id, data) {
    const mentor = await mentorRepository.update(id, data);
    if (!mentor) {
      throw new Error('Mentor not found');
    }
    return mentor;
  }

  async deleteMentor(id) {
    const mentor = await mentorRepository.delete(id);
    if (!mentor) {
      throw new Error('Mentor not found');
    }
    return mentor;
  }
}

export default new MentorService();
