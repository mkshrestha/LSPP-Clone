import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService';

interface Student {
  _id: string;
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  photo: string;
}

const StudentsPage: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchStudents = async () => {
    try {
      const data = await studentService.getAll();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const openAddModal = () => {
    setEditingStudent(null);
    setName('');
    setRole('');
    setBio('');
    setLinkedin('');
    setPhotoFile(null);
    setPhotoPreview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setName(student.name);
    setRole(student.role);
    setBio(student.bio);
    setLinkedin(student.linkedin || '');
    setPhotoFile(null);
    setPhotoPreview(student.photo);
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
      if (editingStudent) {
        await studentService.update(editingStudent._id, formData);
      } else {
        await studentService.create(formData);
      }
      setIsModalOpen(false);
      fetchStudents();
    } catch (error) {
      console.error('Error saving student:', error);
      alert('Failed to save student. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await studentService.delete(id);
      setDeleteConfirmId(null);
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
      alert('Failed to delete student.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Manage Student Partners</h1>
          <p className="text-on-surface-variant font-body-md mt-1">
            Create, update, or remove student partners shown on the homepage
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover-lift flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Student Partner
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
                  <th className="px-6 py-4 font-bold text-label-md">Campus / Role</th>
                  <th className="px-6 py-4 font-bold text-label-md">Bio</th>
                  <th className="px-6 py-4 font-bold text-label-md">LinkedIn</th>
                  <th className="px-6 py-4 font-bold text-label-md text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                      No student partners found. Add some to get started!
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student._id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4">
                        <img
                          src={student.photo}
                          alt={student.name}
                          className="w-12 h-12 rounded-full object-cover border border-border-subtle"
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-body-md">{student.name}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant">{student.role}</td>
                      <td className="px-6 py-4 text-body-md text-on-surface-variant max-w-xs truncate">
                        {student.bio}
                      </td>
                      <td className="px-6 py-4 text-body-md">
                        {student.linkedin ? (
                          <a
                            href={student.linkedin}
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
                            onClick={() => openEditModal(student)}
                            className="text-primary hover:bg-primary-fixed/20 p-2 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(student._id)}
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
              {editingStudent ? 'Edit Student Partner' : 'Add Student Partner'}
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
                  <label className="block text-label-md text-on-surface mb-2">Campus / Role</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    placeholder="e.g. Pulchowk Campus"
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
                    required={!editingStudent}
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
              Are you sure you want to delete this student partner? This action cannot be undone.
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

export default StudentsPage;
