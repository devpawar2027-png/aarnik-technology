import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, ImageIcon } from 'lucide-react';
import { getWorkshopById } from '@/lib/management-service-phase2';

export const metadata = {
  title: 'Workshop Images - Aarnik Admin',
};

export default async function AdminWorkshopImagesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const workshop = await getWorkshopById(id);

  if (!workshop) {
    notFound();
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <Link
            href="/admin/workshops"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Workshops</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Workshop Gallery: {workshop.name}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Photographs and participant presentations from {workshop.institute} ({workshop.date || 'Campus Event'}).
          </p>
        </div>

        <Link
          href="/admin/gallery/create"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-medium rounded shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Photos</span>
        </Link>
      </div>

      {/* Images Grid */}
      <div className="bg-white border border-gray-200 rounded p-6 shadow-xs">
        {(!workshop.images || workshop.images.length === 0) ? (
          <div className="text-center py-12">
            <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-gray-700">No Workshop Photos Yet</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
              Photos uploaded for this workshop will appear here with captions and sequence management.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {workshop.images.map((img) => (
              <div
                key={img.id}
                className="group relative bg-gray-50 border border-gray-200 rounded overflow-hidden shadow-xs hover:shadow-sm transition-all"
              >
                <div className="w-full h-36 bg-gray-100 overflow-hidden">
                  <img
                    src={img.url}
                    alt={img.caption || 'Workshop Photo'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-medium text-gray-800 truncate">{img.caption || 'Campus Session'}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Sequence: {img.sequence}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
