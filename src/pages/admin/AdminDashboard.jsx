import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminMetrics from '@/components/admin/AdminMetrics';
import RecentInquiries from '@/components/admin/RecentInquiries';
import UpcomingInvoices from '@/components/admin/UpcomingInvoices';
import AdminSecurityBanner from '@/components/admin/AdminSecurityBanner';
import { Loader2 } from 'lucide-react';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [inq, inv] = await Promise.all([
          base44.entities.Inquiry.list('-created_date', 10),
          base44.entities.Invoice.list('-issueDate', 10),
        ]);
        
        setInquiries(inq || []);
        setInvoices(inv || []);

        // Calculate metrics
        const totalInquiries = inq?.length || 0;
        const paidInvoices = inv?.filter(i => i.status === 'paid') || [];
        const totalRevenue = paidInvoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);

        setMetrics({
          totalInquiries,
          totalRevenue,
          pendingInvoices: (inv?.filter(i => i.status === 'sent' || i.status === 'draft') || []).length,
          conversionRate: totalInquiries > 0 ? ((paidInvoices.length / totalInquiries) * 100).toFixed(1) : 0,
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
        {/* Security banner */}
        <AdminSecurityBanner />

        {/* Page header */}
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Dashboard</h1>
          <p className="text-[#94A3B8]">Welcome back. Here's what's happening with your business.</p>
        </div>

        {/* Metrics grid */}
        {metrics && <AdminMetrics metrics={metrics} />}

        {/* Content grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent inquiries */}
          <div className="lg:col-span-2">
            <RecentInquiries inquiries={inquiries} />
          </div>

          {/* Upcoming invoices */}
          <div>
            <UpcomingInvoices invoices={invoices} />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}