import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Menu, X, LogOut, Home, MessageSquare, FileText, Users, BarChart3 } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: Home },
  { label: 'Inquiries', to: '/admin/inquiries', icon: MessageSquare },
  { label: 'Invoices', to: '/admin/invoices', icon: FileText },
  { label: 'Clients', to: '/admin/clients', icon: Users },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
];

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await base44.auth.logout('/');
  };

  return (
    <div className="flex h-screen bg-[#050A14]">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } transition-all duration-300 bg-[#070B18] border-r border-[rgba(59,130,246,0.1)] overflow-hidden flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-[rgba(59,130,246,0.1)]">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-sm bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <span className="text-xs font-black text-white font-mono">D</span>
            </div>
            <span className="font-black text-white hidden sm:inline">ADMIN</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    : 'text-[#94A3B8] hover:text-white hover:bg-[rgba(59,130,246,0.05)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden md:inline text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout button */}
        <div className="p-4 border-t border-[rgba(59,130,246,0.1)]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[rgba(59,130,246,0.05)] font-semibold transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden md:inline text-sm">Logout</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-[#070B18] border-b border-[rgba(59,130,246,0.1)] px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-[rgba(59,130,246,0.1)] rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-[#94A3B8]" />
            ) : (
              <Menu className="w-5 h-5 text-[#94A3B8]" />
            )}
          </button>

          <Link
            to="/"
            className="text-sm text-[#94A3B8] hover:text-white transition-colors"
          >
            ← Back to portfolio
          </Link>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8 max-w-7xl mx-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}