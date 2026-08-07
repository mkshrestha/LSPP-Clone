class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findAll(query = {}) {
    return this.model.find(query);
  }

  async findById(id) {
    return this.model.findById(id);
  }

  async create(data) {
    const record = new this.model(data);
    return record.save();
  }

  async update(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id);
  }
}

export default BaseRepository;
