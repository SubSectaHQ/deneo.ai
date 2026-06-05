import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import {
  Activity,
  BarChart3,
  Command,
  ExternalLink,
  FileText,
  Home,
  LockKeyhole,
  LogOut,
  Menu,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: Home, desc: 'Command center' },
  { label: 'Inquiries', to: '/admin/inquiries', icon: MessageSquare, desc: 'Project intake' },
  { label: 'Invoices', to: '/admin/invoices', icon: FileText, desc: 'Billing workflow' },
  { label: 'Clients', to: '/admin/clients', icon: Users, desc: 'Relationship base' },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3, desc: 'Traffic signals' },
];

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const activeItem = NAV_ITEMS.find((item) => item.to === location.pathname) || NAV_ITEMS[0];

  const handleLogout = async () => {
    await base44.auth.logout('/');
  };

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#030712] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(0,212,255,0.08),transparent_35%,rgba(16,185,129,0.05)_65%,transparent)]" />
        <div className="absolute left-[18.5rem] top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300/40 via-blue-500/10 to-transparent lg:block" />
      </div>

      <div
        className={`${
          sidebarOpen ? 'w-[19rem]' : 'w-0'
        } relative z-20 flex flex-col overflow-hidden border-r border-cyan-400/10 bg-[#050A14]/95 transition-all duration-300 backdrop-blur-xl`}
      >
        <div className="border-b border-cyan-400/10 p-5">
          <Link to="/admin" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden border border-cyan-300/30 bg-cyan-300/10">
              <div className="absolute inset-0 grid-bg-dense opacity-30" />
              <span className="relative font-mono text-sm font-black text-cyan-100">D</span>
            </div>
            <div>
              <p className="font-black tracking-normal text-white">DENEO.AI</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-cyan-300">Admin Console</p>
            </div>
          </Link>

          <div className="mt-5 border border-emerald-400/15 bg-emerald-400/[0.05] p-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200">Role gated</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              Admin routes are wrapped by the protected access check.
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative flex items-center gap-3 border px-4 py-3 transition-all ${
                  isActive
                    ? 'border-cyan-400/30 bg-cyan-400/[0.08] text-cyan-100'
                    : 'border-transparent text-[#94A3B8] hover:border-white/10 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {isActive && <span className="absolute left-0 top-0 h-full w-px bg-cyan-300" />}
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="min-w-0">
                  <span className="block text-sm font-black">{item.label}</span>
                  <span className="block truncate font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748B]">
                    {item.desc}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-cyan-400/10 p-4">
          <div className="mb-3 grid grid-cols-2 gap-2">
            <div className="border border-white/10 bg-white/[0.03] p-3">
              <Activity className="h-4 w-4 text-cyan-300" />
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748B]">Live ops</p>
            </div>
            <div className="border border-white/10 bg-white/[0.03] p-3">
              <LockKeyhole className="h-4 w-4 text-amber-300" />
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748B]">Private</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 border border-white/10 px-4 py-3 text-[#94A3B8] transition-all hover:border-rose-400/25 hover:bg-rose-400/[0.06] hover:text-white"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-sm font-black">Logout</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-cyan-400/10 bg-[#050A14]/80 px-4 py-3 backdrop-blur-xl md:px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="border border-white/10 p-2 text-[#94A3B8] transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.06] hover:text-white"
            aria-label={sidebarOpen ? 'Collapse admin navigation' : 'Open admin navigation'}
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <div className="hidden min-w-0 items-center gap-3 md:flex">
            <Command className="h-4 w-4 text-cyan-300" />
            <div>
              <p className="text-sm font-black text-white">{activeItem.label}</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748B]">{activeItem.desc}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-2 text-emerald-100 sm:flex">
              <Sparkles className="h-4 w-4" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">Operator view</span>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-white/10 px-3 py-2 text-sm font-semibold text-[#94A3B8] transition-colors hover:border-cyan-400/30 hover:text-white"
            >
              Portfolio
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <main className="mx-auto w-full max-w-[92rem] p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
