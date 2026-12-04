'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Users,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  Layers,
  Sparkles,
  Linkedin,
  Github,
  Twitter,
  User,
  Briefcase,
} from 'lucide-react';
import type { TeamPageData, TeamMemberItem } from '@/lib/company-pages-types';
import { ALLOWED_IMAGE_ACCEPT, validateClientImageFile } from '@/lib/resolve-image';

interface AdminTeamManagerProps {
  initialData: TeamPageData;
}

export default function AdminTeamManager({ initialData }: AdminTeamManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'members' | 'intro' | 'banner'>('members');
  const [form, setForm] = useState<TeamPageData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Member edit modal
  const [editingMember, setEditingMember] = useState<TeamMemberItem | null>(null);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const check = validateClientImageFile(file);
    if (!check.valid) {
      setErrorMessage(check.error || 'Only image files up to 5 MB are allowed.');
      e.target.value = '';
      return;
    }

    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setter(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAll = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/admin/pages/team', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to update Team Page content.');
      }

      setSuccessMessage('Team members and content successfully updated & synchronized!');
      setTimeout(() => setSuccessMessage(null), 5000);
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving changes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveMember = () => {
    if (!editingMember) return;
    if (editingMember.id) {
      setForm((prev) => ({
        ...prev,
        members: prev.members.map((m) => (m.id === editingMember.id ? editingMember : m)),
      }));
    } else {
      const newId = form.members.length > 0 ? Math.max(...form.members.map((m) => m.id)) + 1 : 1;
      setForm((prev) => ({
        ...prev,
        members: [...prev.members, { ...editingMember, id: newId }],
      }));
    }
    setIsMemberModalOpen(false);
    setEditingMember(null);
  };

  const handleDeleteMember = (id: number) => {
    if (confirm('Are you sure you want to remove this team member?')) {
      setForm((prev) => ({
        ...prev,
        members: prev.members.filter((m) => m.id !== id),
      }));
    }
  };

  return (
    <div className="space-y-6 pb-20 max-w-7xl mx-auto">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-1">
            <span>AARNIK ADMIN</span>
            <span>•</span>
            <span>COMPANY PAGES</span>
            <span>•</span>
            <span className="text-[#0B3D91] font-bold">OUR TEAM</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center">
            <Users className="w-6 h-6 mr-2 text-[#0B3D91]" />
            Team & Leadership Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Showcase executive directors, engineering leads, designers, and specialists driving digital craftsmanship.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/team"
            target="_blank"
            className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-sm transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
            <span>View Live Page</span>
          </Link>

          <button
            type="button"
            onClick={() => handleSaveAll()}
            disabled={isSubmitting}
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-1.5" />
            )}
            <span>Save All Changes</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center shadow-sm">
          <CheckCircle2 className="w-5 h-5 mr-2 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center shadow-sm">
          <AlertCircle className="w-5 h-5 mr-2 shrink-0 text-red-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200/80 shadow-sm flex flex-wrap gap-2">
        {[
          { id: 'members', label: `Team Members (${form.members.length})`, icon: Users },
          { id: 'intro', label: 'Intro & Headings', icon: Sparkles },
          { id: 'banner', label: 'Banner & SEO', icon: Layers },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0B3D91] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 mr-1.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Members */}
      {activeTab === 'members' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">
              Active Team Roster
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingMember({
                  id: 0,
                  name: '',
                  designation: '',
                  department: 'Engineering',
                  avatarUrl: '',
                  bio: '',
                  linkedInUrl: '',
                  githubUrl: '',
                  experienceYears: 5,
                  sequence: form.members.length + 1,
                  status: 'Active',
                });
                setIsMemberModalOpen(true);
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-1" />
              <span>Add Member</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {form.members.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square w-full bg-slate-100">
                    {member.avatarUrl ? (
                      <Image src={member.avatarUrl} alt={member.name} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <User className="w-12 h-12" />
                      </div>
                    )}
                    <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-700 shadow-sm">
                      Seq #{member.sequence}
                    </span>
                  </div>

                  <div className="p-4 space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{member.name}</h3>
                    <p className="text-xs font-semibold text-[#DC2626]">{member.designation}</p>
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#0B3D91] mt-1">
                      {member.department}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 pt-2 border-t border-slate-100">
                  <div className="flex items-center space-x-1.5 text-slate-400">
                    {member.linkedInUrl && <Linkedin className="w-3.5 h-3.5" />}
                    {member.githubUrl && <Github className="w-3.5 h-3.5" />}
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingMember({ ...member });
                        setIsMemberModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-slate-600 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMember(member.id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-[#DC2626] hover:text-white text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Intro */}
      {activeTab === 'intro' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Introductory Content & Subheadings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge</label>
              <input
                type="text"
                value={form.intro.badge}
                onChange={(e) => setForm({ ...form, intro: { ...form.intro, badge: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Heading</label>
              <input
                type="text"
                value={form.intro.heading}
                onChange={(e) => setForm({ ...form, intro: { ...form.intro, heading: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              rows={4}
              value={form.intro.description}
              onChange={(e) => setForm({ ...form, intro: { ...form.intro, description: e.target.value } })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>
        </div>
      )}

      {/* Tab 3: Banner & SEO */}
      {activeTab === 'banner' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Banner Section & SEO Metadata
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Banner Title</label>
              <input
                type="text"
                value={form.banner.title}
                onChange={(e) => setForm({ ...form, banner: { ...form.banner, title: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Banner Subtitle</label>
              <input
                type="text"
                value={form.banner.subtitle}
                onChange={(e) => setForm({ ...form, banner: { ...form.banner, subtitle: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meta Title</label>
            <input
              type="text"
              value={form.banner.metaTitle}
              onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaTitle: e.target.value } })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={form.banner.metaDescription}
              onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaDescription: e.target.value } })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>
        </div>
      )}

      {/* Member Edit Modal */}
      {isMemberModalOpen && editingMember && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-900">
              {editingMember.id ? 'Edit Team Member' : 'Add Team Member'}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={editingMember.name}
                  onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
                <input
                  type="text"
                  value={editingMember.designation}
                  onChange={(e) => setEditingMember({ ...editingMember, designation: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
                <input
                  type="text"
                  value={editingMember.department}
                  onChange={(e) => setEditingMember({ ...editingMember, department: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Experience (Years)</label>
                <input
                  type="number"
                  value={editingMember.experienceYears || 0}
                  onChange={(e) => setEditingMember({ ...editingMember, experienceYears: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Avatar Photo (URL or Upload)</label>
              <input
                type="text"
                value={editingMember.avatarUrl}
                onChange={(e) => setEditingMember({ ...editingMember, avatarUrl: e.target.value })}
                placeholder="https://... or choose file below"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs mb-2 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
              <input
                type="file"
                accept={ALLOWED_IMAGE_ACCEPT}
                onChange={(e) => handleFileUpload(e, (url) => setEditingMember({ ...editingMember, avatarUrl: url }))}
                className="text-xs text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bio / Profile Summary</label>
              <textarea
                rows={3}
                value={editingMember.bio || ''}
                onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn Profile</label>
                <input
                  type="text"
                  value={editingMember.linkedInUrl || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, linkedInUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">GitHub Profile</label>
                <input
                  type="text"
                  value={editingMember.githubUrl || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, githubUrl: e.target.value })}
                  placeholder="https://github.com/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sequence</label>
                <input
                  type="number"
                  value={editingMember.sequence}
                  onChange={(e) => setEditingMember({ ...editingMember, sequence: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                <select
                  value={editingMember.status}
                  onChange={(e) => setEditingMember({ ...editingMember, status: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsMemberModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveMember}
                className="px-4 py-2 rounded-xl bg-[#0B3D91] text-white text-xs font-bold shadow-sm hover:bg-[#082965]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
