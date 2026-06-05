import { AlertTriangle, Database, ShieldCheck } from 'lucide-react';

export default function AdminSecurityBanner() {
  return (
    <div className="relative overflow-hidden border border-amber-400/25 bg-amber-400/[0.06] p-4">
      <div className="absolute inset-y-0 left-0 w-px bg-amber-300" />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-300" />
          <div>
            <p className="mb-1 font-mono text-xs font-black uppercase tracking-widest text-amber-300">
              Security Notice
            </p>
            <p className="max-w-3xl text-sm leading-relaxed text-amber-100/85">
              Server-side entity permissions must be verified in Base44 before production deployment. Admin routes are client-gated, but entity ACLs remain the source of truth.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="border border-amber-400/20 bg-black/10 px-3 py-2">
            <ShieldCheck className="mb-1 h-4 w-4 text-emerald-300" />
            <span className="font-mono uppercase tracking-[0.16em] text-amber-100/75">Route gate</span>
          </div>
          <div className="border border-amber-400/20 bg-black/10 px-3 py-2">
            <Database className="mb-1 h-4 w-4 text-cyan-300" />
            <span className="font-mono uppercase tracking-[0.16em] text-amber-100/75">ACL check</span>
          </div>
        </div>
      </div>
    </div>
  );
}
