import React, { useEffect, useState } from 'react';
import { resourceService } from '../../services/resourceService';

interface Resource {
  _id: string;
  title: string;
  cta: string;
  bg: string;
  image: string;
  link: string;
}

const COLOR_PRESETS = [
  { value: '#dde3fa', label: 'Lavender/Blue' },
  { value: '#dcf3e3', label: 'Light Green' },
  { value: '#faefd6', label: 'Gold/Cream' },
  { value: '#fbe2e4', label: 'Soft Pink' },
];

const ResourcesPage: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [cta, setCta] = useState('');
  const [bg, setBg] = useState(COLOR_PRESETS[0].value);
  const [link, setLink] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchResources = async () => {
    try {
      const data = await resourceService.getAll();
      setResources(data);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const openAddModal = () => {
    setEditingResource(null);
    setTitle('');
    setCta('');
    setBg(COLOR_PRESETS[0].value);
    setLink('');
    setImageFile(null);
    setImagePreview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (resource: Resource) => {
    setEditingResource(resource);
    setTitle(resource.title);
    setCta(resource.cta);
    setBg(resource.bg);
    setLink(resource.link || '');
    setImageFile(null);
    setImagePreview(resource.image);
    setIsModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('cta', cta);
    formData.append('bg', bg);
    formData.append('link', link);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingResource) {
        await resourceService.update(editingResource._id, formData);
      } else {
        await resourceService.create(formData);
      }
      setIsModalOpen(false);
      fetchResources();
    } catch (error) {
      console.error('Error saving resource:', error);
      alert('Failed to save resource. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await resourceService.delete(id);
      setDeleteConfirmId(null);
      fetchResources();
    } catch (error) {
      console.error('Error deleting resource:', error);
      alert('Failed to delete resource.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Manage Resources</h1>
          <p className="text-on-surface-variant font-body-md mt-1">
            Create, update, or remove resources shared with visitors
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover-lift flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Resource
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-2xl border border-border-subtle overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container border-b border-border-subtle">
                  <th className="px-6 py-4 font-bold text-label-md">Icon / Image</th>
                  <th className="px-6 py-4 font-bold text-label-md">Title</th>
                  <th className="px-6 py-4 font-bold text-label-md">CTA Label</th>
                  <th className="px-6 py-4 font-bold text-label-md">Background</th>
                  <th className="px-6 py-4 font-bold text-label-md">External Link</th>
                  <th className="px-6 py-4 font-bold text-label-md text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {resources.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                      No resources found. Add some to get started!
                    </td>
                  </tr>
                ) : (
                  resources.map((resource) => (
                    <tr key={resource._id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center p-2 border border-border-subtle"
                          style={{ backgroundColor: resource.bg }}
                        >
                          <img src={resource.image} alt={resource.title} className="w-full h-full object-contain" />
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-body-md">{resource.title}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant">{resource.cta}</td>
                      <td className="px-6 py-4 text-body-md font-mono text-xs">
                        <span
                          className="inline-block w-4 h-4 rounded-full border border-border-subtle mr-2 align-middle"
                          style={{ backgroundColor: resource.bg }}
                        />
                        {resource.bg}
                      </td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant truncate max-w-xs">
                        {resource.link && resource.link !== '#' ? (
                          <a
                            href={resource.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {resource.link}
                          </a>
                        ) : (
                          <span className="text-on-surface-variant/40">Default (#)</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => openEditModal(resource)}
                            className="text-primary hover:bg-primary-fixed/20 p-2 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(resource._id)}
                            className="text-error hover:bg-error-container/20 p-2 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <span className="material-symbols-outlined text-lg">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Save Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl border border-border-subtle w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 shadow-xl">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">
              {editingResource ? 'Edit Resource' : 'Add Resource'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-label-md text-on-surface mb-2">Title</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    placeholder="e.g. Look at the Byte Side"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-2">CTA Label</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    placeholder="e.g. Checkout recordings"
                    value={cta}
                    onChange={(e) => setCta(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-label-md text-on-surface mb-2">Background Color (Hex)</label>
                  <div className="flex gap-2 mb-2">
                    {COLOR_PRESETS.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setBg(color.value)}
                        className={`w-8 h-8 rounded-full border ${
                          bg === color.value ? 'border-primary ring-2 ring-primary/20' : 'border-border-subtle'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.label}
                      />
                    ))}
                  </div>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md font-mono"
                    placeholder="#ffffff"
                    value={bg}
                    onChange={(e) => setBg(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-2">Redirect Link (Optional)</label>
                  <input
                    type="text"
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    placeholder="https://linkedin.com/company/..."
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-md text-on-surface mb-2">Image / Icon</label>
                <div className="flex items-center gap-6">
                  {imagePreview && (
                    <div
                      className="w-20 h-20 rounded-xl flex items-center justify-center p-3 border border-border-subtle"
                      style={{ backgroundColor: bg }}
                    >
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    required={!editingResource}
                    onChange={handleImageChange}
                    className="text-body-md"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 border border-border-subtle rounded-xl text-on-surface-variant hover:bg-surface-container font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary-container transition-colors"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl border border-border-subtle w-full max-w-md p-6 shadow-xl">
            <h3 className="font-headline-md text-headline-md text-error mb-4">Confirm Delete</h3>
            <p className="text-on-surface-variant font-body-md mb-6">
              Are you sure you want to delete this resource? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 border border-border-subtle rounded-xl text-on-surface-variant hover:bg-surface-container font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 bg-error text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourcesPage;
