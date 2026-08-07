import BaseRepository from './baseRepository.js';
import Student from '../models/Student.js';

class StudentRepository extends BaseRepository {
  constructor() {
    super(Student);
  }
}

export default new StudentRepository();
