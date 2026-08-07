import highlightRepository from '../repositories/highlightRepository.js';

class HighlightService {
  async getAllHighlights() {
    return highlightRepository.findAll();
  }

  async getHighlightById(id) {
    const highlight = await highlightRepository.findById(id);
    if (!highlight) {
      throw new Error('Highlight not found');
    }
    return highlight;
  }

  async createHighlight(data) {
    return highlightRepository.create(data);
  }

  async updateHighlight(id, data) {
    const highlight = await highlightRepository.update(id, data);
    if (!highlight) {
      throw new Error('Highlight not found');
    }
    return highlight;
  }

  async deleteHighlight(id) {
    const highlight = await highlightRepository.delete(id);
    if (!highlight) {
      throw new Error('Highlight not found');
    }
    return highlight;
  }
}

export default new HighlightService();
