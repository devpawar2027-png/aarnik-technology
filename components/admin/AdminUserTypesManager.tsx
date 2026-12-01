'use client';

import React, { useState } from 'react';
import type { UserTypeItem, PermissionMatrix } from '@/lib/management-types';
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Shield,
  Key,
  Check,
} from 'lucide-react';

interface Props {
  initialRecords: UserTypeItem[];
}

const MODULES_LIST = [
  { key: 'inquiry', label: 'Inquiry Management' },
  { key: 'services', label: 'Services Management' },
  { key: 'internship', label: 'Internship Management' },
  { key: 'products', label: 'Products Management' },
  { key: 'portfolio', label: 'Portfolio Management' },
  { key: 'blog', label: 'Blog Management' },
  { key: 'hiring', label: 'Hiring & Applications' },
  { key: 'gallery', label: 'Gallery Management' },
  { key: 'slider', label: 'Slider Management' },
  { key: 'our_app', label: 'Our App Management' },
  { key: 'testimonial', label: 'Testimonial Management' },
  { key: 'settings', label: 'System Settings' },
  { key: 'users', label: 'User & Roles' },
  { key: 'locations', label: 'Locations (Country/State/City)' },
];

export default function AdminUserTypesManager({ initialRecords }: Props) {
  const [records, setRecords] = useState<UserTypeItem[]>(initialRecords);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<UserTypeItem | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [descInput, setDescInput] = useState('');

  // Permission Matrix Modal
  const [permModalOpen, setPermModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserTypeItem | null>(null);
  const [permissionsState, setPermissionsState] = useState<PermissionMatrix>({});

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const filtered = records.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      (r.description && r.description.toLowerCase().includes(search.toLowerCase()))
  );

  const openAddModal = () => {
    setEditingItem(null);
    setNameInput('');
    setDescInput('');
    setModalOpen(true);
  };

  const openEditModal = (item: UserTypeItem) => {
    setEditingItem(item);
    setNameInput(item.name);
    setDescInput(item.description || '');
    setModalOpen(true);
  };

  const openAccessModal = (item: UserTypeItem) => {
    setSelectedRole(item);
    setPermissionsState(JSON.parse(JSON.stringify(item.permissions || {})));
    setPermModalOpen(true);
  };

  const handlePermCheckbox = (modKey: string, action: 'view' | 'add' | 'edit' | 'delete') => {
    setPermissionsState((prev) => {
      const mod = prev[modKey] || { view: false, add: false, edit: false, delete: false };
      return {
        ...prev,
        [modKey]: {
          ...mod,
          [action]: !mod[action],
        },
      };
    });
  };

  const handleSavePermissions = async () => {
    if (!selectedRole) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/users/types/${selectedRole.id}/permissions`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ permissions: permissionsState }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) =>
          prev.map((r) => (r.id === selectedRole.id ? { ...r, permissions: permissionsState } : r))
        );
        setPermModalOpen(false);
        setMessage({ text: data.message, type: 'success' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item: UserTypeItem) => {
    const nextStatus = item.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/admin/users/types/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.map((r) => (r.id === item.id ? { ...r, status: nextStatus } : r)));
      }
    } catch (err) {
      //
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this user role?')) return;
    try {
      const res = await fetch(`/api/admin/users/types/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
        setMessage({ text: 'User type deleted successfully', type: 'success' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingItem) {
        const res = await fetch(`/api/admin/users/types/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: nameInput, description: descInput }),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => prev.map((r) => (r.id === editingItem.id ? data.data : r)));
          setModalOpen(false);
          setMessage({ text: 'User type updated successfully', type: 'success' });
        }
      } else {
        const res = await fetch('/api/admin/users/types', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameInput,
            slug: nameInput.toLowerCase().replace(/\s+/g, '-'),
            description: descInput,
            status: 'Active',
          }),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => [...prev, data.data]);
          setModalOpen(false);
          setMessage({ text: 'User type created successfully', type: 'success' });
        }
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Matching Screenshot 10 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">User Type</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Role-Based Access Control (RBAC), administrative privileges, and module permission definitions.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm flex items-center transition-colors"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add Data
        </button>
      </div>

      {message && (
        <div
          className={`p-3 rounded-lg flex items-center text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 mr-2 flex-shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0 text-rose-600" />
          )}
          {message.text}
        </div>
      )}

      {/* Top Filter Bar */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <select className="px-2 py-1 border border-slate-300 rounded text-xs focus:outline-none">
            <option>20</option>
            <option>50</option>
            <option>100</option>
          </select>
        </div>
        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Table Matching Screenshot 10: #, Name, Access (pencil button), Action (Edit, Delete, Switch) */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <tr>
                <th className="px-4 py-2.5 w-12 text-center">#</th>
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5 w-24 text-center">Access</th>
                <th className="px-4 py-2.5 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-2 text-center font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-3.5 h-3.5 text-blue-600" />
                      <span className="font-semibold">{item.name}</span>
                      {item.description && (
                        <span className="text-[11px] text-slate-400 font-normal truncate max-w-sm">
                          — {item.description}
                        </span>
                      )}
                    </div>
                  </td>
                  {/* Access Column: Pencil Button exactly as shown in Screenshot 10 */}
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => openAccessModal(item)}
                      className="w-6 h-6 rounded bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 inline-flex items-center justify-center transition-colors border border-slate-200"
                      title="Configure Permissions"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center justify-center space-x-1.5">
                      {/* Edit Button */}
                      <button
                        onClick={() => openEditModal(item)}
                        className="w-6 h-6 rounded bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Edit"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-6 h-6 rounded bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      {/* Switch Toggle */}
                      <button
                        onClick={() => handleToggleStatus(item)}
                        className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                          item.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'
                        }`}
                        title={item.status}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                            item.status === 'Active' ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No user types found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Permissions Matrix Modal */}
      {permModalOpen && selectedRole && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center space-x-2">
                <Key className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-800">
                  Access Permissions: <span className="text-blue-600">{selectedRole.name}</span>
                </h3>
              </div>
              <button onClick={() => setPermModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              <p className="text-xs text-slate-500">
                Grant or revoke granular CRUD (View, Add, Edit, Delete) capabilities across application modules for this role.
              </p>

              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 font-semibold text-slate-700">
                    <tr>
                      <th className="px-3 py-2">Module Name</th>
                      <th className="px-3 py-2 text-center w-16">View</th>
                      <th className="px-3 py-2 text-center w-16">Add</th>
                      <th className="px-3 py-2 text-center w-16">Edit</th>
                      <th className="px-3 py-2 text-center w-16">Delete</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MODULES_LIST.map((mod) => {
                      const perms = permissionsState[mod.key] || { view: false, add: false, edit: false, delete: false };
                      return (
                        <tr key={mod.key} className="hover:bg-slate-50/70">
                          <td className="px-3 py-2 font-medium text-slate-800">{mod.label}</td>
                          <td className="px-3 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={perms.view}
                              onChange={() => handlePermCheckbox(mod.key, 'view')}
                              className="w-4 h-4 text-blue-600 rounded border-slate-300 cursor-pointer"
                            />
                          </td>
                          <td className="px-3 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={perms.add}
                              onChange={() => handlePermCheckbox(mod.key, 'add')}
                              className="w-4 h-4 text-blue-600 rounded border-slate-300 cursor-pointer"
                            />
                          </td>
                          <td className="px-3 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={perms.edit}
                              onChange={() => handlePermCheckbox(mod.key, 'edit')}
                              className="w-4 h-4 text-blue-600 rounded border-slate-300 cursor-pointer"
                            />
                          </td>
                          <td className="px-3 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={perms.delete}
                              onChange={() => handlePermCheckbox(mod.key, 'delete')}
                              className="w-4 h-4 text-blue-600 rounded border-slate-300 cursor-pointer"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end space-x-2 px-5 py-3 border-t border-slate-100 bg-slate-50">
              <button
                type="button"
                onClick={() => setPermModalOpen(false)}
                className="px-4 py-1.5 border border-slate-200 text-slate-600 rounded text-xs font-medium hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSavePermissions}
                disabled={saving}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm transition-colors flex items-center"
              >
                {saving ? 'Updating...' : 'Save Permissions'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Role Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">
                {editingItem ? 'Edit User Type' : 'Add User Type'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  User Type / Role Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  required
                  placeholder="e.g. Content Manager, Sales Rep"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={descInput}
                  onChange={(e) => setDescInput(e.target.value)}
                  placeholder="Role scope and responsibilities"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-1.5 border border-slate-200 text-slate-600 rounded text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm transition-colors"
                >
                  {saving ? 'Saving...' : editingItem ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
