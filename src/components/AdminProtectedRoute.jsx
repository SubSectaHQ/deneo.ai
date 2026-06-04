import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Loader2 } from 'lucide-react';

export default function AdminProtectedRoute() {
  const [isAdmin, setIsAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAdminAccess = async () => {
      try {
        const user = await base44.auth.me();
        // Only admin users can access admin routes
        const hasAdminAccess = user && user.role === 'admin';
        setIsAdmin(hasAdminAccess);
      } catch (e) {
        // Not authenticated or error fetching user
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminAccess();
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#050A14]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-6 h-6 text-cyan-400 animate-spin" />
          <p className="font-mono text-xs text-[#475569]">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}