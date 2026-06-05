import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

export default function UpcomingInvoices({ invoices }) {
  const pendingInvoices = invoices.filter(i => i.status === 'sent' || i.status === 'draft');

  return (
    <section className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="border border-amber-400/20 bg-amber-400/[0.06] p-2">
            <FileText className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Pending</h2>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Draft and sent invoices</p>
          </div>
        </div>
        <Link to="/admin/invoices" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {pendingInvoices.length === 0 ? (
          <p className="border border-white/10 bg-white/[0.03] p-4 text-sm text-[#475569]">No pending invoices</p>
        ) : (
          pendingInvoices.slice(0, 5).map((invoice) => (
            <div
              key={invoice.id}
              className="border border-[rgba(59,130,246,0.1)] bg-[rgba(59,130,246,0.04)] p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm truncate">{invoice.invoiceNumber}</p>
                  <p className="text-[#94A3B8] text-xs mt-1">${Number(invoice.amount || 0).toLocaleString()}</p>
                </div>
                <AdminStatusPill status={invoice.status} className="ml-2 whitespace-nowrap" />
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
