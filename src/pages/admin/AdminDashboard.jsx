import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminMetrics from '@/components/admin/AdminMetrics';
import RecentInquiries from '@/components/admin/RecentInquiries';
import UpcomingInvoices from '@/components/admin/UpcomingInvoices';
import AdminSecurityBanner from '@/components/admin/AdminSecurityBanner';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminPipelineBoard from '@/components/admin/AdminPipelineBoard';
import { ArrowRight, FileClock, Inbox, Loader2, Radar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [inq, inv, cl] = await Promise.all([
          base44.entities.Inquiry.list('-created_date', 100),
          base44.entities.Invoice.list('-issueDate', 100),
          base44.entities.Client.list('-created_date', 100),
        ]);
        
        setInquiries(inq || []);
        setInvoices(inv || []);
        setClients(cl || []);

        // Calculate metrics
        const totalInquiries = inq?.length || 0;
        const paidInvoices = inv?.filter(i => i.status === 'paid') || [];
        const totalRevenue = paidInvoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);

        setMetrics({
          totalInquiries,
          newInquiries: (inq?.filter(i => i.status === 'new') || []).length,
          totalRevenue,
          pendingInvoices: (inv?.filter(i => i.status === 'sent' || i.status === 'draft') || []).length,
        });
      } catch (e) {
        console.error('Error loading dashboard:', e);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-[#94A3B8] mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="text-cyan-400 hover:text-cyan-300">
              Try again
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <AdminSecurityBanner />

        <AdminPageHeader
          title="Operations Dashboard"
          description="A private cockpit for DENEO.AI inquiries, billing, client records, and public-site signals."
          meta={[
            { label: 'Inquiries', value: inquiries.length },
            { label: 'Invoices', value: invoices.length },
            { label: 'Clients', value: clients.length },
            { label: 'Access', value: 'Admin' },
          ]}
        />

        {metrics && <AdminMetrics metrics={metrics} />}

        <div className="grid gap-4 lg:grid-cols-4">
          <Link
            to="/admin/inquiries"
            className="group border border-blue-400/15 bg-blue-400/[0.045] p-5 transition-all hover:border-blue-300/30"
          >
            <Inbox className="h-5 w-5 text-blue-300" />
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-200/70">Intake Queue</p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Review new messages, qualify scope, and mark inquiry progress.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-200">
              Open inquiries <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            to="/admin/invoices"
            className="group border border-amber-400/15 bg-amber-400/[0.045] p-5 transition-all hover:border-amber-300/30"
          >
            <FileClock className="h-5 w-5 text-amber-300" />
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-200/70">Billing Flow</p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Create invoices, update status, and keep draft/sent work visible.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-200">
              Open invoices <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            to="/admin/clients"
            className="group border border-cyan-400/15 bg-cyan-400/[0.045] p-5 transition-all hover:border-cyan-300/30"
          >
            <Users className="h-5 w-5 text-cyan-300" />
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/70">Client Base</p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Keep leads, active work, and completed relationships in one private registry.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-cyan-200">
              Open clients <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            to="/admin/analytics"
            className="group border border-emerald-400/15 bg-emerald-400/[0.045] p-5 transition-all hover:border-emerald-300/30"
          >
            <Radar className="h-5 w-5 text-emerald-300" />
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200/70">Signal Map</p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Read public-site activity without exposing private admin paths.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-200">
              Open analytics <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

        <AdminPipelineBoard inquiries={inquiries} invoices={invoices} clients={clients} />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentInquiries inquiries={inquiries} />
          </div>
          <div>
            <UpcomingInvoices invoices={invoices} />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
