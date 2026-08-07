import highlightService from '../services/highlightService.js';

export const getHighlights = async (req, res) => {
  try {
    const highlights = await highlightService.getAllHighlights();
    res.json(highlights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHighlightById = async (req, res) => {
  try {
    const highlight = await highlightService.getHighlightById(req.params.id);
    res.json(highlight);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createHighlight = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.src = `/uploads/${req.file.filename}`;
    }
    if (!data.src) {
      return res.status(400).json({ message: 'Image (src) is required' });
    }
    const highlight = await highlightService.createHighlight(data);
    res.status(201).json(highlight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateHighlight = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.src = `/uploads/${req.file.filename}`;
    }
    const highlight = await highlightService.updateHighlight(req.params.id, data);
    res.json(highlight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteHighlight = async (req, res) => {
  try {
    await highlightService.deleteHighlight(req.params.id);
    res.json({ message: 'Highlight deleted successfully' });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
