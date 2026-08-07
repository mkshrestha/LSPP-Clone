import BaseRepository from './baseRepository.js';
import Resource from '../models/Resource.js';

class ResourceRepository extends BaseRepository {
  constructor() {
    super(Resource);
  }
}

export default new ResourceRepository();
