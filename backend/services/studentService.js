import studentRepository from '../repositories/studentRepository.js';

class StudentService {
  async getAllStudents() {
    return studentRepository.findAll();
  }

  async getStudentById(id) {
    const student = await studentRepository.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  }

  async createStudent(data) {
    return studentRepository.create(data);
  }

  async updateStudent(id, data) {
    const student = await studentRepository.update(id, data);
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  }

  async deleteStudent(id) {
    const student = await studentRepository.delete(id);
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  }
}

export default new StudentService();
