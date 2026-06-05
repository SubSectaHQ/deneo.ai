import { useState } from 'react';
import { Briefcase, Building2, DollarSign, Mail, Phone, Save, User, X } from 'lucide-react';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

export default function ClientModal({ client, onClose, onSave, isCreating }) {
  const [formData, setFormData] = useState(
    client || {
      name: '',
      email: '',
      phone: '',
      company: '',
      projectType: 'other',
      status: 'lead',
      totalValue: 0,
      notes: '',
    }
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isCreating) {
        await onSave(formData);
      } else {
        await onSave(client.id, formData);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden border border-cyan-400/15 bg-[#07111F] shadow-2xl shadow-black/40">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="relative flex items-start justify-between gap-4 border-b border-[rgba(59,130,246,0.1)] p-6">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">Client Record</p>
            <h2 className="mt-2 text-2xl font-black tracking-normal text-white">{isCreating ? 'New Client' : 'Edit Client'}</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">Private contact, project type, status, and relationship notes.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-white/10 p-2 text-[#94A3B8] transition-colors hover:border-cyan-400/30 hover:text-white"
            aria-label="Close client modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="relative max-h-[calc(92vh-11rem)] overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="border border-white/10 bg-white/[0.035] p-4">
              <User className="mb-3 h-4 w-4 text-cyan-300" />
              <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Name *</span>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-3 text-white outline-none focus:border-cyan-300/40"
                required
              />
            </label>
            <label className="border border-white/10 bg-white/[0.035] p-4">
              <Mail className="mb-3 h-4 w-4 text-emerald-300" />
              <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Email *</span>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-3 text-white outline-none focus:border-cyan-300/40"
                required
              />
            </label>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label>
              <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#94A3B8]">
                <Phone className="h-4 w-4 text-cyan-300" />
                Phone
              </span>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 text-white outline-none focus:border-cyan-300/40"
              />
            </label>
            <label>
              <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#94A3B8]">
                <Building2 className="h-4 w-4 text-emerald-300" />
                Company
              </span>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 text-white outline-none focus:border-cyan-300/40"
              />
            </label>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label>
              <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#94A3B8]">
                <Briefcase className="h-4 w-4 text-amber-300" />
                Project Type
              </span>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 text-white outline-none focus:border-cyan-300/40"
              >
                <option value="ai_system">AI System</option>
                <option value="automation">Automation</option>
                <option value="event_tech">Event Tech</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold text-[#94A3B8]">Status</span>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 text-white outline-none focus:border-cyan-300/40"
              >
                <option value="lead">Lead</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <label>
              <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#94A3B8]">
                <DollarSign className="h-4 w-4 text-emerald-300" />
                Total Project Value
              </span>
            <input
              type="number"
              value={formData.totalValue}
                onChange={(e) => setFormData({ ...formData, totalValue: Number.parseFloat(e.target.value) || 0 })}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 text-white outline-none focus:border-cyan-300/40"
            />
            </label>
            <AdminStatusPill status={formData.status} className="h-11 justify-center px-4" />
          </div>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-[#94A3B8]">Notes</span>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="h-24 w-full resize-none border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-cyan-300/40"
            />
          </label>

          <div className="mt-6 flex justify-end gap-3 border-t border-[rgba(59,130,246,0.1)] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="border border-white/10 px-4 py-2.5 text-sm font-semibold text-[#94A3B8] transition-colors hover:border-white/20 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 border border-cyan-300/30 bg-cyan-300 px-4 py-2.5 text-sm font-black text-[#050A14] transition-colors hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
