import mentorService from '../services/mentorService.js';

export const getMentors = async (req, res) => {
  try {
    const mentors = await mentorService.getAllMentors();
    res.json(mentors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMentorById = async (req, res) => {
  try {
    const mentor = await mentorService.getMentorById(req.params.id);
    res.json(mentor);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createMentor = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
    }
    if (!data.photo) {
      return res.status(400).json({ message: 'Photo is required' });
    }
    const mentor = await mentorService.createMentor(data);
    res.status(201).json(mentor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateMentor = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
    }
    const mentor = await mentorService.updateMentor(req.params.id, data);
    res.json(mentor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteMentor = async (req, res) => {
  try {
    await mentorService.deleteMentor(req.params.id);
    res.json({ message: 'Mentor deleted successfully' });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
