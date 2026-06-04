import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    if (isCreating) {
      await onSave(formData);
    } else {
      await onSave(client.id, formData);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[rgba(59,130,246,0.1)]">
          <h2 className="text-2xl font-black text-white">{isCreating ? 'New Client' : 'Edit Client'}</h2>
          <button onClick={onClose} className="text-[#94A3B8] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Project Type</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
              >
                <option value="ai_system">AI System</option>
                <option value="automation">Automation</option>
                <option value="event_tech">Event Tech</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
              >
                <option value="lead">Lead</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Total Project Value ($)</label>
            <input
              type="number"
              value={formData.totalValue}
              onChange={(e) => setFormData({ ...formData, totalValue: parseFloat(e.target.value) || 0 })}
              className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white h-20 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-[rgba(59,130,246,0.1)]">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-cyan-500 text-[#050A14] hover:bg-cyan-400"
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}