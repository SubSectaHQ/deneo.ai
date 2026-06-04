import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function InquiryModal({ inquiry, onClose, onUpdate }) {
  const [status, setStatus] = useState(inquiry.status);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = async () => {
    setIsSubmitting(true);
    await onUpdate(inquiry.id, { status });
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-[rgba(59,130,246,0.1)]">
          <h2 className="text-2xl font-black text-white">Inquiry Details</h2>
          <button onClick={onClose} className="text-[#94A3B8] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Name</label>
            <p className="text-white">{inquiry.name}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Organisation</label>
            <p className="text-white">{inquiry.organisation || '-'}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Project Type</label>
            <p className="text-white capitalize">{inquiry.projectType?.replace('_', ' ')}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Brief</label>
            <p className="text-white text-sm leading-relaxed">{inquiry.brief}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#94A3B8] mb-2">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2 text-white"
            >
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="responded">Responded</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 p-6 border-t border-[rgba(59,130,246,0.1)]">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={handleSave}
            disabled={isSubmitting}
            className="bg-cyan-500 text-[#050A14] hover:bg-cyan-400"
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>
    </div>
  );
}