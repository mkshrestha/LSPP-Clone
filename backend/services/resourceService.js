import resourceRepository from '../repositories/resourceRepository.js';

class ResourceService {
  async getAllResources() {
    return resourceRepository.findAll();
  }

  async getResourceById(id) {
    const resource = await resourceRepository.findById(id);
    if (!resource) {
      throw new Error('Resource not found');
    }
    return resource;
  }

  async createResource(data) {
    return resourceRepository.create(data);
  }

  async updateResource(id, data) {
    const resource = await resourceRepository.update(id, data);
    if (!resource) {
      throw new Error('Resource not found');
    }
    return resource;
  }

  async deleteResource(id) {
    const resource = await resourceRepository.delete(id);
    if (!resource) {
      throw new Error('Resource not found');
    }
    return resource;
  }
}

export default new ResourceService();
