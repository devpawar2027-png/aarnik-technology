'use client';

import React, { useState } from 'react';
import type { CityItem, StateItem, CountryItem } from '@/lib/management-types';
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Building,
} from 'lucide-react';

interface Props {
  initialCities: CityItem[];
  countries: CountryItem[];
  states: StateItem[];
}

export default function AdminCitiesManager({ initialCities, countries, states }: Props) {
  const [records, setRecords] = useState<CityItem[]>(initialCities);
  const [selectedCountryId, setSelectedCountryId] = useState<number | 'ALL'>('ALL');
  const [selectedStateId, setSelectedStateId] = useState<number | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CityItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    countryId: countries[0]?.id || 1,
    stateId: states[0]?.id || 1,
    sequence: 1,
    isDeparture: false,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const availableStatesForSelectedCountry =
    selectedCountryId === 'ALL'
      ? states
      : states.filter((s) => s.countryId === selectedCountryId);

  const availableStatesForForm = states.filter((s) => s.countryId === formData.countryId);

  const filtered = records
    .filter((r) => {
      const matchesCountry = selectedCountryId === 'ALL' || r.countryId === selectedCountryId;
      const matchesState = selectedStateId === 'ALL' || r.stateId === selectedStateId;
      const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
      return matchesCountry && matchesState && matchesSearch;
    })
    .sort((a, b) => (sortOrder === 'ASC' ? a.sequence - b.sequence : b.sequence - a.sequence));

  const openAddModal = () => {
    setEditingItem(null);
    const cId = selectedCountryId !== 'ALL' ? selectedCountryId : countries[0]?.id || 1;
    const matchingStates = states.filter((s) => s.countryId === cId);
    setFormData({
      name: '',
      countryId: cId,
      stateId: matchingStates[0]?.id || 1,
      sequence: records.length + 1,
      isDeparture: false,
    });
    setModalOpen(true);
  };

  const openEditModal = (item: CityItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      countryId: item.countryId,
      stateId: item.stateId,
      sequence: item.sequence,
      isDeparture: item.isDeparture,
    });
    setModalOpen(true);
  };

  const handleSequenceChange = async (item: CityItem, newSeq: number) => {
    setRecords((prev) => prev.map((c) => (c.id === item.id ? { ...c, sequence: newSeq } : c)));
    try {
      await fetch(`/api/admin/locations/cities/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
    } catch (err) {
      //
    }
  };

  const handleToggleDeparture = async (item: CityItem) => {
    const nextVal = !item.isDeparture;
    try {
      const res = await fetch(`/api/admin/locations/cities/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDeparture: nextVal }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) =>
          prev.map((c) => (c.id === item.id ? { ...c, isDeparture: nextVal } : c))
        );
      }
    } catch (err) {
      //
    }
  };

  const handleToggleStatus = async (item: CityItem) => {
    const nextStatus = item.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/admin/locations/cities/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.map((c) => (c.id === item.id ? { ...c, status: nextStatus } : c)));
      }
    } catch (err) {
      //
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this city location?')) return;
    try {
      const res = await fetch(`/api/admin/locations/cities/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((c) => c.id !== id));
        setMessage({ text: 'City deleted successfully', type: 'success' });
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
        const res = await fetch(`/api/admin/locations/cities/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => prev.map((c) => (c.id === editingItem.id ? data.data : c)));
          setModalOpen(false);
          setMessage({ text: 'City updated successfully', type: 'success' });
        }
      } else {
        const res = await fetch('/api/admin/locations/cities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => [...prev, data.data]);
          setModalOpen(false);
          setMessage({ text: 'City added successfully', type: 'success' });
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
      {/* Header Matching Screenshot 15 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">City</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Operational cities, branch headquarters, and departure hub designations.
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

      {/* Top Filter Bar Matching Screenshot 15: Country, State, 20, Sequence Number, ASC, Search */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Country Filter */}
          <select
            value={selectedCountryId}
            onChange={(e) => {
              const val = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
              setSelectedCountryId(val);
              setSelectedStateId('ALL');
            }}
            className="px-3 py-1 border border-slate-300 rounded text-xs font-medium text-slate-700 focus:outline-none"
          >
            <option value="ALL">All Countries</option>
            {countries.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* State Filter */}
          <select
            value={selectedStateId}
            onChange={(e) =>
              setSelectedStateId(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
            }
            className="px-3 py-1 border border-slate-300 rounded text-xs font-medium text-slate-700 focus:outline-none"
          >
            <option value="ALL">All States</option>
            {availableStatesForSelectedCountry.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select className="px-2 py-1 border border-slate-300 rounded text-xs focus:outline-none">
            <option>20</option>
            <option>50</option>
            <option>100</option>
          </select>
          <select className="px-2 py-1 border border-slate-300 rounded text-xs focus:outline-none">
            <option>Sequence Number</option>
            <option>Name</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as any)}
            className="px-2 py-1 border border-slate-300 rounded text-xs focus:outline-none"
          >
            <option value="ASC">ASC</option>
            <option value="DESC">DESC</option>
          </select>
        </div>
        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Table Matching Screenshot 15: #, Name, Sequence, Is Departure?, Action */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <tr>
                <th className="px-4 py-2.5 w-12 text-center">#</th>
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5">State / Country</th>
                <th className="px-4 py-2.5 w-40">Sequence</th>
                <th className="px-4 py-2.5 text-center w-32">Is Departure?</th>
                <th className="px-4 py-2.5 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-2 text-center font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="flex items-center space-x-2">
                      <Building className="w-3.5 h-3.5 text-blue-600" />
                      <span className="font-semibold">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-slate-600">
                    <span className="text-[11px] text-slate-500">
                      {item.stateName}, {item.countryName}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="number"
                      value={item.sequence}
                      onChange={(e) => handleSequenceChange(item, Number(e.target.value))}
                      className="w-20 px-2 py-1 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </td>
                  {/* Is Departure? Column: Switch Toggle */}
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => handleToggleDeparture(item)}
                      className={`w-10 h-5 inline-flex items-center rounded-full p-0.5 transition-colors ${
                        item.isDeparture ? 'bg-emerald-500' : 'bg-slate-300'
                      }`}
                      title={item.isDeparture ? 'Departure Hub' : 'Standard'}
                    >
                      <div
                        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                          item.isDeparture ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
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
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No cities found for selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">
                {editingItem ? 'Edit City' : 'Add City'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Country <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.countryId}
                  onChange={(e) => {
                    const cId = Number(e.target.value);
                    const matching = states.filter((s) => s.countryId === cId);
                    setFormData({
                      ...formData,
                      countryId: cId,
                      stateId: matching[0]?.id || 1,
                    });
                  }}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  State <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.stateId}
                  onChange={(e) => setFormData({ ...formData, stateId: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {availableStatesForForm.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  City Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g. Ahmedabad, Surat"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Sequence Number</label>
                <input
                  type="number"
                  value={formData.sequence}
                  onChange={(e) => setFormData({ ...formData, sequence: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="inline-flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isDeparture}
                    onChange={(e) => setFormData({ ...formData, isDeparture: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 cursor-pointer"
                  />
                  <span className="text-xs font-medium text-slate-700">Is Departure City?</span>
                </label>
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
