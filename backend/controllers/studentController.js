import studentService from '../services/studentService.js';

export const getStudents = async (req, res) => {
  try {
    const students = await studentService.getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    res.json(student);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
    }
    if (!data.photo) {
      return res.status(400).json({ message: 'Photo is required' });
    }
    const student = await studentService.createStudent(data);
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
    }
    const student = await studentService.updateStudent(req.params.id, data);
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    await studentService.deleteStudent(req.params.id);
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
