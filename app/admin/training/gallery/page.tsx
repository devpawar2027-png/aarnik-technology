'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Image as ImageIcon, Plus, Trash2, Calendar, Tag, X } from 'lucide-react';
import { initialTrainingGallery, TrainingGalleryItem } from '@/lib/training-data';

export default function AdminTrainingGalleryPage() {
  const [gallery, setGallery] = useState<TrainingGalleryItem[]>(initialTrainingGallery);
  const [filter, setFilter] = useState<'All' | 'Graduation' | 'Training'>('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [newItem, setNewItem] = useState({
    title: '',
    category: 'Training' as 'Graduation' | 'Training',
    imageUrl: '',
    caption: '',
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title || !newItem.imageUrl) return;

    const item: TrainingGalleryItem = {
      id: gallery.length > 0 ? Math.max(...gallery.map((g) => g.id)) + 1 : 1,
      title: newItem.title,
      category: newItem.category,
      imageUrl: newItem.imageUrl,
      caption: newItem.caption || newItem.title,
      date: new Date().toISOString().split('T')[0],
    };

    setGallery([item, ...gallery]);
    setNewItem({
      title: '',
      category: 'Training',
      imageUrl: '',
      caption: '',
    });
    setModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (!confirm('Are you sure you want to remove this photo?')) return;
    setGallery(gallery.filter((g) => g.id !== id));
  };

  const filtered = gallery.filter((item) => {
    if (filter === 'All') return true;
    return item.category.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ImageIcon className="w-6 h-6 text-[#0B3D91]" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Training Photo Gallery Management
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage classroom photographs, graduation convocation images, and training workshop snapshots.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          <span>+ Add Photo to Gallery</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {(['All', 'Graduation', 'Training'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#0B3D91] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500 font-semibold">
          Showing {filtered.length} photos
        </span>
      </div>

      {/* Photos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full bg-slate-100">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-[#0B3D91] text-white shadow-xs">
                  {item.category}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-sm text-slate-900 leading-snug">{item.title}</h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.caption}</p>
              </div>
            </div>

            <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{item.date}</span>
              </span>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                title="Remove photo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">Add Gallery Photo</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  placeholder="e.g. Flutter Mobile Architecture Sprint"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newItem.category}
                  onChange={(e) =>
                    setNewItem({ ...newItem, category: e.target.value as any })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
                >
                  <option value="Training">Training</option>
                  <option value="Graduation">Graduation</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Image URL *</label>
                <input
                  type="text"
                  required
                  value={newItem.imageUrl}
                  onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#0B3D91] font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Caption</label>
                <textarea
                  rows={2}
                  value={newItem.caption}
                  onChange={(e) => setNewItem({ ...newItem, caption: e.target.value })}
                  placeholder="Describe the activity or milestone..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0B3D91] text-white font-bold"
                >
                  Add Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

