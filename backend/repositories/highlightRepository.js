import BaseRepository from './baseRepository.js';
import Highlight from '../models/Highlight.js';

class HighlightRepository extends BaseRepository {
  constructor() {
    super(Highlight);
  }
}

export default new HighlightRepository();
