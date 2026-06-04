import { formatDistance } from 'date-fns';
import { ChevronRight } from 'lucide-react';

export default function InvoiceTable({ invoices, onSelectInvoice }) {
  return (
    <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgba(59,130,246,0.1)]">
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Invoice</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Project</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Due Date</th>
              <th className="relative px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(59,130,246,0.05)]">
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="hover:bg-[rgba(59,130,246,0.05)] transition-colors cursor-pointer"
                onClick={() => onSelectInvoice(invoice)}
              >
                <td className="px-6 py-4 text-white font-semibold text-sm">{invoice.invoiceNumber}</td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">{invoice.projectName}</td>
                <td className="px-6 py-4 text-white font-semibold text-sm">${invoice.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
                      invoice.status === 'paid'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : invoice.status === 'overdue'
                        ? 'bg-red-500/10 text-red-400'
                        : 'bg-amber-500/10 text-amber-400'
                    }`}
                  >
                    {invoice.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {invoices.length === 0 && (
        <div className="p-8 text-center text-[#475569]">No invoices found</div>
      )}
    </div>
  );
}