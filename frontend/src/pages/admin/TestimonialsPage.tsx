import React, { useEffect, useState } from 'react';
import { testimonialService } from '../../services/testimonialService';

interface Testimonial {
  _id: string;
  name: string;
  batch: string;
  quote: string;
  avatar?: string;
}

const TestimonialsPage: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [batch, setBatch] = useState('');
  const [quote, setQuote] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchTestimonials = async () => {
    try {
      const data = await testimonialService.getAll();
      setTestimonials(data);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const openAddModal = () => {
    setEditingTestimonial(null);
    setName('');
    setBatch('');
    setQuote('');
    setAvatarFile(null);
    setAvatarPreview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setName(testimonial.name);
    setBatch(testimonial.batch);
    setQuote(testimonial.quote);
    setAvatarFile(null);
    setAvatarPreview(testimonial.avatar || null);
    setIsModalOpen(true);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('batch', batch);
    formData.append('quote', quote);
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }

    try {
      if (editingTestimonial) {
        await testimonialService.update(editingTestimonial._id, formData);
      } else {
        await testimonialService.create(formData);
      }
      setIsModalOpen(false);
      fetchTestimonials();
    } catch (error) {
      console.error('Error saving testimonial:', error);
      alert('Failed to save testimonial. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await testimonialService.delete(id);
      setDeleteConfirmId(null);
      fetchTestimonials();
    } catch (error) {
      console.error('Error deleting testimonial:', error);
      alert('Failed to delete testimonial.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Manage Testimonials</h1>
          <p className="text-on-surface-variant font-body-md mt-1">
            Create, update, or remove student partner testimonials
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover-lift flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Testimonial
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
                  <th className="px-6 py-4 font-bold text-label-md">Avatar</th>
                  <th className="px-6 py-4 font-bold text-label-md">Name</th>
                  <th className="px-6 py-4 font-bold text-label-md">Batch</th>
                  <th className="px-6 py-4 font-bold text-label-md">Quote</th>
                  <th className="px-6 py-4 font-bold text-label-md text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {testimonials.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                      No testimonials found. Add some to get started!
                    </td>
                  </tr>
                ) : (
                  testimonials.map((testimonial) => (
                    <tr key={testimonial._id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full overflow-hidden border border-border-subtle flex items-center justify-center">
                          {testimonial.avatar ? (
                            <img
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="material-symbols-outlined text-primary/40">person</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-body-md">{testimonial.name}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant">{testimonial.batch}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant max-w-sm truncate">
                        {testimonial.quote}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => openEditModal(testimonial)}
                            className="text-primary hover:bg-primary-fixed/20 p-2 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(testimonial._id)}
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
              {editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-label-md text-on-surface mb-2">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-2">Batch</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    placeholder="e.g. Batch of 2025"
                    value={batch}
                    onChange={(e) => setBatch(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-md text-on-surface mb-2">Quote</label>
                <textarea
                  required
                  rows={5}
                  className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md resize-none"
                  placeholder="Paste quote here..."
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-label-md text-on-surface mb-2">Avatar Image (Optional)</label>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-xl bg-primary/10 border border-border-subtle flex items-center justify-center overflow-hidden">
                    {avatarPreview ? (
                      <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-primary/40 text-4xl">person</span>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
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
              Are you sure you want to delete this testimonial? This action cannot be undone.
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

export default TestimonialsPage;
