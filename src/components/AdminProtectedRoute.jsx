import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Loader2, LockKeyhole, ShieldCheck } from 'lucide-react';

export default function AdminProtectedRoute() {
  const [isAdmin, setIsAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkAdminAccess = async () => {
      try {
        const user = await base44.auth.me();
        const hasAdminAccess = user && user.role === 'admin';
        if (isMounted) setIsAdmin(hasAdminAccess);
      } catch (e) {
        if (isMounted) setIsAdmin(false);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    checkAdminAccess();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#030712]">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(0,212,255,0.08),transparent_40%,rgba(16,185,129,0.06)_72%,transparent)]" />
        <div className="relative w-full max-w-md border border-cyan-400/15 bg-[#07111F]/90 p-6 text-center backdrop-blur-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-cyan-300/25 bg-cyan-300/[0.08]">
            <LockKeyhole className="h-5 w-5 text-cyan-300" />
          </div>
          <p className="mt-5 font-mono text-[10px] font-black uppercase tracking-[0.26em] text-cyan-300">
            Admin Checkpoint
          </p>
          <h1 className="mt-3 text-2xl font-black tracking-normal text-white">Verifying Access</h1>
          <div className="mt-5 flex items-center justify-center gap-3 text-sm text-[#94A3B8]">
            <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
            <span>Checking DENEO.AI admin role</span>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-emerald-200">
            <ShieldCheck className="h-4 w-4" />
            <span className="font-mono uppercase tracking-[0.18em]">Protected route</span>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
