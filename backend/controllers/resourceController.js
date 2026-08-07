import resourceService from '../services/resourceService.js';

export const getResources = async (req, res) => {
  try {
    const resources = await resourceService.getAllResources();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getResourceById = async (req, res) => {
  try {
    const resource = await resourceService.getResourceById(req.params.id);
    res.json(resource);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createResource = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }
    if (!data.image) {
      return res.status(400).json({ message: 'Image is required' });
    }
    const resource = await resourceService.createResource(data);
    res.status(201).json(resource);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateResource = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }
    const resource = await resourceService.updateResource(req.params.id, data);
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteResource = async (req, res) => {
  try {
    await resourceService.deleteResource(req.params.id);
    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
