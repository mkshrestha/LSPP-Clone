import BaseRepository from './baseRepository.js';
import Admin from '../models/Admin.js';

class AdminRepository extends BaseRepository {
  constructor() {
    super(Admin);
  }

  async findByEmail(email) {
    return this.model.findOne({ email });
  }
}

export default new AdminRepository();
