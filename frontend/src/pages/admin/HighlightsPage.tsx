import React, { useEffect, useState } from 'react';
import { highlightService } from '../../services/highlightService';

interface Highlight {
  _id: string;
  src: string;
  span: string;
  height: string;
}

const SPAN_OPTIONS = [
  { value: 'col-span-1', label: '1 Column Span' },
  { value: 'col-span-2', label: '2 Column Span' },
  { value: 'col-span-2 row-span-2', label: '2 Column & 2 Row Span' },
];

const HEIGHT_OPTIONS = [
  { value: 'h-64', label: 'Short (256px)' },
  { value: 'h-96', label: 'Medium (384px)' },
  { value: 'min-h-[34rem]', label: 'Tall (544px)' },
];

const HighlightsPage: React.FC = () => {
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHighlight, setEditingHighlight] = useState<Highlight | null>(null);

  // Form states
  const [span, setSpan] = useState(SPAN_OPTIONS[0].value);
  const [height, setHeight] = useState(HEIGHT_OPTIONS[0].value);
  const [srcFile, setSrcFile] = useState<File | null>(null);
  const [srcPreview, setSrcPreview] = useState<string | null>(null);

  // Delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchHighlights = async () => {
    try {
      const data = await highlightService.getAll();
      setHighlights(data);
    } catch (error) {
      console.error('Error fetching highlights:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHighlights();
  }, []);

  const openAddModal = () => {
    setEditingHighlight(null);
    setSpan(SPAN_OPTIONS[0].value);
    setHeight(HEIGHT_OPTIONS[0].value);
    setSrcFile(null);
    setSrcPreview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (highlight: Highlight) => {
    setEditingHighlight(highlight);
    setSpan(highlight.span || SPAN_OPTIONS[0].value);
    setHeight(highlight.height || HEIGHT_OPTIONS[0].value);
    setSrcFile(null);
    setSrcPreview(highlight.src);
    setIsModalOpen(true);
  };

  const handleSrcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSrcFile(file);
      setSrcPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('span', span);
    formData.append('height', height);
    if (srcFile) {
      formData.append('src', srcFile);
    }

    try {
      if (editingHighlight) {
        await highlightService.update(editingHighlight._id, formData);
      } else {
        await highlightService.create(formData);
      }
      setIsModalOpen(false);
      fetchHighlights();
    } catch (error) {
      console.error('Error saving highlight:', error);
      alert('Failed to save highlight. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await highlightService.delete(id);
      setDeleteConfirmId(null);
      fetchHighlights();
    } catch (error) {
      console.error('Error deleting highlight:', error);
      alert('Failed to delete highlight.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Manage Highlights</h1>
          <p className="text-on-surface-variant font-body-md mt-1">
            Create, update, or remove nostalgia memoREEL grid highlights
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover-lift flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Highlight Image
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {highlights.length === 0 ? (
            <div className="col-span-full bg-surface-container-lowest border border-border-subtle rounded-2xl py-16 text-center text-on-surface-variant font-body-md">
              No highlights found. Add some images to show in the grid!
            </div>
          ) : (
            highlights.map((highlight) => (
              <div
                key={highlight._id}
                className="bg-surface-container-lowest rounded-2xl border border-border-subtle overflow-hidden shadow-sm flex flex-col group"
              >
                <div className="h-48 overflow-hidden bg-surface-container relative">
                  <img
                    src={highlight.src}
                    alt="Highlight"
                    className="w-full h-full object-cover group-hover:scale-105 transition-standard"
                  />
                  <div className="absolute top-2 right-2 flex gap-1.5">
                    <button
                      onClick={() => openEditModal(highlight)}
                      className="bg-white/90 hover:bg-white text-primary p-2 rounded-xl shadow-md transition-colors"
                      title="Edit Layout"
                    >
                      <span className="material-symbols-outlined text-sm leading-none block">edit</span>
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(highlight._id)}
                      className="bg-white/90 hover:bg-white text-error p-2 rounded-xl shadow-md transition-colors"
                      title="Delete"
                    >
                      <span className="material-symbols-outlined text-sm leading-none block">delete</span>
                    </button>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col gap-2 bg-surface-container-lowest text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant font-semibold">Grid Width:</span>
                    <span className="font-mono bg-surface-container px-1.5 py-0.5 rounded">
                      {highlight.span}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant font-semibold">Grid Height:</span>
                    <span className="font-mono bg-surface-container px-1.5 py-0.5 rounded">
                      {highlight.height}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Save Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl border border-border-subtle w-full max-w-xl p-8 shadow-xl">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">
              {editingHighlight ? 'Edit Highlight Image' : 'Add Highlight Image'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="block text-label-md text-on-surface mb-2 font-semibold">Image Source</label>
                <div className="flex items-center gap-6">
                  {srcPreview && (
                    <img
                      src={srcPreview}
                      alt="Preview"
                      className="w-20 h-20 rounded-xl object-cover border border-border-subtle bg-surface-container"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    required={!editingHighlight}
                    onChange={handleSrcChange}
                    className="text-body-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-label-md text-on-surface mb-2 font-semibold">Grid Columns Span</label>
                  <select
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    value={span}
                    onChange={(e) => setSpan(e.target.value)}
                  >
                    {SPAN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-2 font-semibold">Grid Height</label>
                  <select
                    className="w-full bg-surface-container-low border border-border-subtle rounded-xl py-2.5 px-4 focus:outline-none focus:border-primary transition-colors text-body-md"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                  >
                    {HEIGHT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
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
              Are you sure you want to delete this highlight image? This action cannot be undone.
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

export default HighlightsPage;
