import { useLocation, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Home } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';

const isMac = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  const { data: authData, isFetched } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        return { user, isAuthenticated: true };
      } catch (error) {
        return { user: null, isAuthenticated: false };
      }
    },
  });

  const isAdmin = isFetched && authData?.isAuthenticated && authData?.user?.role === 'admin';

  return (
    <GlobalLayout>
      <div className="relative flex min-h-[82vh] items-center justify-center px-6 py-32">
        <div className="w-full max-w-xl text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#475569]">Error 404</p>

          <h1 className="mt-4 text-8xl font-black leading-none tracking-tight text-gradient md:text-9xl">
            404
          </h1>

          <h2 className="mt-6 text-2xl font-black tracking-tight text-white">
            This page doesn&apos;t exist
          </h2>

          <p className="mx-auto mt-4 max-w-md text-[#94A3B8] leading-relaxed font-light">
            I couldn&apos;t find{' '}
            <span className="font-mono text-sm text-cyan-300">/{pageName}</span>. It may have moved,
            or the link was mistyped.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-white to-[#F0F4FF] px-6 py-3.5 text-sm font-semibold text-[#050A14] transition-all duration-200 hover:shadow-lg hover:shadow-white/20 sm:w-auto"
            >
              <Home className="h-4 w-4" />
              Back home
            </Link>
            <Link
              to="/systems"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/5 px-6 py-3.5 text-sm font-semibold text-cyan-300 backdrop-blur-sm transition-all duration-200 hover:border-cyan-500/70 hover:bg-cyan-500/10 sm:w-auto"
            >
              View projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <p className="mt-8 font-mono text-[11px] text-[#475569]">
            or press{' '}
            <kbd className="rounded border border-[rgba(59,130,246,0.2)] bg-[rgba(59,130,246,0.06)] px-1.5 py-0.5 text-[#94A3B8]">
              {isMac ? '⌘' : 'Ctrl'} K
            </kbd>{' '}
            to search
          </p>

          {isAdmin && (
            <div className="mx-auto mt-12 max-w-md rounded-lg border border-amber-400/20 bg-amber-400/[0.06] p-4 text-left">
              <p className="font-mono text-[10px] uppercase tracking-widest text-amber-300">Admin note</p>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                This route has no page yet. If it should exist, build it in the Base44 Builder.
              </p>
            </div>
          )}
        </div>
      </div>
    </GlobalLayout>
  );
}
