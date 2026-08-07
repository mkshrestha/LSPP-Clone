import React, { useEffect, useState } from 'react';
import { mentorService } from '../../services/mentorService';

interface Mentor {
  _id: string;
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  photo: string;
}

const MentorsPage: React.FC = () => {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMentor, setEditingMentor] = useState<Mentor | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchMentors = async () => {
    try {
      const data = await mentorService.getAll();
      setMentors(data);
    } catch (error) {
      console.error('Error fetching mentors:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMentors();
  }, []);

  const openAddModal = () => {
    setEditingMentor(null);
    setName('');
    setRole('');
    setBio('');
    setLinkedin('');
    setPhotoFile(null);
    setPhotoPreview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (mentor: Mentor) => {
    setEditingMentor(mentor);
    setName(mentor.name);
    setRole(mentor.role);
    setBio(mentor.bio);
    setLinkedin(mentor.linkedin || '');
    setPhotoFile(null);
    setPhotoPreview(mentor.photo);
    setIsModalOpen(true);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('role', role);
    formData.append('bio', bio);
    formData.append('linkedin', linkedin);
    if (photoFile) {
      formData.append('photo', photoFile);
    }

    try {
      if (editingMentor) {
        await mentorService.update(editingMentor._id, formData);
      } else {
        await mentorService.create(formData);
      }
      setIsModalOpen(false);
      fetchMentors();
    } catch (error) {
      console.error('Error saving mentor:', error);
      alert('Failed to save mentor. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await mentorService.delete(id);
      setDeleteConfirmId(null);
      fetchMentors();
    } catch (error) {
      console.error('Error deleting mentor:', error);
      alert('Failed to delete mentor.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Manage Mentors</h1>
          <p className="text-on-surface-variant font-body-md mt-1">
            Create, update, or remove mentors shown on the homepage
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover-lift flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Mentor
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
                  <th className="px-6 py-4 font-bold text-label-md">Photo</th>
                  <th className="px-6 py-4 font-bold text-label-md">Name</th>
                  <th className="px-6 py-4 font-bold text-label-md">Role</th>
                  <th className="px-6 py-4 font-bold text-label-md">Bio</th>
                  <th className="px-6 py-4 font-bold text-label-md">LinkedIn</th>
                  <th className="px-6 py-4 font-bold text-label-md text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {mentors.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                      No mentors found. Add some to get started!
                    </td>
                  </tr>
                ) : (
                  mentors.map((mentor) => (
                    <tr key={mentor._id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4">
                        <img
                          src={mentor.photo}
                          alt={mentor.name}
                          className="w-12 h-12 rounded-full object-cover border border-border-subtle"
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-body-md">{mentor.name}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant">{mentor.role}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant max-w-xs truncate">
                        {mentor.bio}
                      </td>
                      <td className="px-6 py-4 text-body-md">
                        {mentor.linkedin ? (
                          <a
                            href={mentor.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            LinkedIn
                          </a>
                        ) : (
                          <span className="text-on-surface-variant/40">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => openEditModal(mentor)}
                            className="text-primary hover:bg-primary-fixed/20 p-2 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(mentor._id)}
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
              {editingMentor ? 'Edit Mentor' : 'Add Mentor'}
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
                  <label className="block text-label-md text-on-surface mb-2">Role</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    placeholder="e.g. Software Engineer"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-md text-on-surface mb-2">LinkedIn Profile URL (Optional)</label>
                <input
                  type="url"
                  className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                  placeholder="https://linkedin.com/in/username"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-label-md text-on-surface mb-2">Bio</label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md resize-none"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-label-md text-on-surface mb-2">Photo</label>
                <div className="flex items-center gap-6">
                  {photoPreview && (
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-20 h-20 rounded-xl object-cover border border-border-subtle"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    required={!editingMentor}
                    onChange={handlePhotoChange}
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
              Are you sure you want to delete this mentor? This action cannot be undone.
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

export default MentorsPage;
