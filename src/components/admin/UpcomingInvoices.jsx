import { Link } from 'react-router-dom';
import { FileText, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function UpcomingInvoices({ invoices }) {
  const pendingInvoices = invoices.filter(i => i.status === 'sent' || i.status === 'draft');

  return (
    <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-black text-white">Pending</h2>
        </div>
        <Link to="/admin/invoices" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold">
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {pendingInvoices.length === 0 ? (
          <p className="text-[#475569] text-sm">No pending invoices</p>
        ) : (
          pendingInvoices.slice(0, 5).map((invoice) => (
            <div
              key={invoice.id}
              className="p-3 bg-[rgba(59,130,246,0.05)] border border-[rgba(59,130,246,0.1)] rounded-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm truncate">{invoice.invoiceNumber}</p>
                  <p className="text-[#94A3B8] text-xs mt-1">${invoice.amount}</p>
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded bg-amber-500/10 text-amber-400 whitespace-nowrap ml-2">
                  {invoice.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}