import { useEffect, useRef, useState } from 'react';
import { Building2, Briefcase, Mail, MessageSquareText, Save, X } from 'lucide-react';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

export default function InquiryModal({ inquiry, onClose, onUpdate }) {
  const [status, setStatus] = useState(inquiry.status);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(typeof document !== 'undefined' ? document.activeElement : null);

  const handleSave = async () => {
    setIsSubmitting(true);
    try {
      await onUpdate(inquiry.id, { status });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    closeButtonRef.current?.focus();
    return () => {
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = dialogRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden border border-cyan-400/15 bg-[#07111F] shadow-2xl shadow-black/40"
      >
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="relative flex items-start justify-between gap-4 border-b border-[rgba(59,130,246,0.1)] p-6">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">Inquiry Record</p>
            <h2 id="inquiry-modal-title" className="mt-2 text-2xl font-black tracking-normal text-white">{inquiry.name}</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">{inquiry.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-white/10 p-2 text-[#94A3B8] transition-colors hover:border-cyan-400/30 hover:text-white"
            aria-label="Close inquiry details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative max-h-[calc(92vh-11rem)] overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="border border-white/10 bg-white/[0.035] p-4">
              <Mail className="h-4 w-4 text-cyan-300" />
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Email</p>
              <a href={`mailto:${inquiry.email}`} className="mt-1 block truncate text-sm font-semibold text-white hover:text-cyan-200">
                {inquiry.email}
              </a>
            </div>
            <div className="border border-white/10 bg-white/[0.035] p-4">
              <Building2 className="h-4 w-4 text-emerald-300" />
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Organisation</p>
              <p className="mt-1 truncate text-sm font-semibold text-white">{inquiry.organisation || '-'}</p>
            </div>
            <div className="border border-white/10 bg-white/[0.035] p-4">
              <Briefcase className="h-4 w-4 text-amber-300" />
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Project Type</p>
              <p className="mt-1 truncate text-sm font-semibold capitalize text-white">{inquiry.projectType?.replace('_', ' ') || '-'}</p>
            </div>
          </div>

          <div className="mt-5 border border-cyan-400/15 bg-cyan-400/[0.045] p-5">
            <div className="mb-3 flex items-center gap-2">
              <MessageSquareText className="h-4 w-4 text-cyan-300" />
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">Brief</p>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-white">{inquiry.brief || 'No brief supplied.'}</p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <label>
              <span className="mb-2 block text-sm font-semibold text-[#94A3B8]">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
                className="h-11 w-full border border-[rgba(59,130,246,0.2)] bg-[#0B1220] px-4 text-white outline-none focus:border-cyan-300/40"
            >
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="responded">Responded</option>
            </select>
            </label>
            <AdminStatusPill status={status} className="h-11 justify-center px-4" />
          </div>
        </div>

        <div className="relative flex justify-end gap-3 border-t border-[rgba(59,130,246,0.1)] bg-[#07111F] p-5">
          <button
            type="button"
            onClick={onClose}
            className="border border-white/10 px-4 py-2.5 text-sm font-semibold text-[#94A3B8] transition-colors hover:border-white/20 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 border border-cyan-300/30 bg-cyan-300 px-4 py-2.5 text-sm font-black text-[#050A14] transition-colors hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {isSubmitting ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
