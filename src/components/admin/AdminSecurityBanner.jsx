import { AlertCircle } from 'lucide-react';

export default function AdminSecurityBanner() {
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
      <div>
        <p className="font-mono text-xs text-amber-400 tracking-widest uppercase font-black mb-1">
          Security Notice
        </p>
        <p className="text-sm text-amber-300/90 leading-relaxed">
          Server-side entity permissions have been configured. Admin access is protected at both client and server levels. Verify ACL rules in Base44 Dashboard before production deployment.
        </p>
      </div>
    </div>
  );
}