import { useMemo, useState } from 'react';
import { ChevronRight, FileText, Search, SlidersHorizontal } from 'lucide-react';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

const formatCurrency = (value) => `$${Number(value || 0).toLocaleString()}`;

const formatDate = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString();
};

export default function InvoiceTable({ invoices, onSelectInvoice }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusOptions = useMemo(() => {
    const statuses = new Set(invoices.map((invoice) => invoice.status).filter(Boolean));
    return ['all', ...Array.from(statuses)];
  }, [invoices]);

  const statusCounts = useMemo(() => (
    invoices.reduce((acc, invoice) => {
      const status = invoice.status || 'unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, { all: invoices.length })
  ), [invoices]);

  const filteredInvoices = useMemo(() => {
    const search = query.trim().toLowerCase();
    return invoices.filter((invoice) => {
      const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
      const haystack = [
        invoice.invoiceNumber,
        invoice.projectName,
        invoice.status,
        invoice.notes,
        invoice.amount,
      ]
        .filter((value) => value !== undefined && value !== null)
        .join(' ')
        .toLowerCase();
      return matchesStatus && (!search || haystack.includes(search));
    });
  }, [invoices, query, statusFilter]);

  return (
    <div className="overflow-hidden border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90">
      <div className="border-b border-[rgba(59,130,246,0.1)] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-cyan-300">Invoice Ledger</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Showing {filteredInvoices.length} of {invoices.length}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative min-w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search invoices"
                className="h-11 w-full border border-white/10 bg-white/[0.04] pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-[#475569] focus:border-cyan-300/40"
              />
            </label>
            <label className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-11 min-w-44 appearance-none border border-white/10 bg-[#0B1220] pl-10 pr-8 text-sm font-semibold capitalize text-white outline-none transition-colors focus:border-cyan-300/40"
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>{status.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {statusOptions.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] transition-colors ${
                statusFilter === status
                  ? 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100'
                  : 'border-white/10 bg-white/[0.03] text-[#64748B] hover:border-cyan-300/25 hover:text-white'
              }`}
            >
              {status.replace(/_/g, ' ')}
              <span className="text-white">{statusCounts[status] || 0}</span>
            </button>
          ))}
        </div>
      </div>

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
            {filteredInvoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="hover:bg-[rgba(59,130,246,0.05)] transition-colors cursor-pointer"
                onClick={() => onSelectInvoice(invoice)}
              >
                <td className="px-6 py-4 text-white font-semibold text-sm">{invoice.invoiceNumber}</td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">{invoice.projectName}</td>
                <td className="px-6 py-4 text-white font-semibold text-sm">{formatCurrency(invoice.amount)}</td>
                <td className="px-6 py-4">
                  <AdminStatusPill status={invoice.status} />
                </td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">{formatDate(invoice.dueDate)}</td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredInvoices.length === 0 && (
        <div className="flex flex-col items-center justify-center p-10 text-center">
          <FileText className="h-6 w-6 text-[#475569]" />
          <p className="mt-3 text-sm font-semibold text-[#94A3B8]">No invoices match this view</p>
          <p className="mt-1 text-xs text-[#475569]">Adjust search or status filters.</p>
        </div>
      )}
    </div>
  );
}
