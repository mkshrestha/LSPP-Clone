import BaseRepository from './baseRepository.js';
import Mentor from '../models/Mentor.js';

class MentorRepository extends BaseRepository {
  constructor() {
    super(Mentor);
  }
}

export default new MentorRepository();
