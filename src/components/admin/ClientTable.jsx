import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, ChevronUp, ChevronDown, Search, SlidersHorizontal, Users } from 'lucide-react';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

const formatCurrency = (value) => `$${Number(value || 0).toLocaleString()}`;

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'company', label: 'Company', hideBelow: 'md' },
  { key: 'email', label: 'Email', hideBelow: 'lg' },
  { key: 'status', label: 'Status' },
  { key: 'totalValue', label: 'Total Value' },
];

const PAGE_SIZE_OPTIONS = [10, 25, 50];

export default function ClientTable({ clients, onSelectClient, isLoading = false }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState({ key: 'name', direction: 'asc' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  const statusOptions = useMemo(() => {
    const statuses = new Set(clients.map((client) => client.status).filter(Boolean));
    return ['all', ...Array.from(statuses)];
  }, [clients]);

  const statusCounts = useMemo(() => (
    clients.reduce((acc, client) => {
      const status = client.status || 'unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, { all: clients.length })
  ), [clients]);

  const filteredClients = useMemo(() => {
    const search = query.trim().toLowerCase();
    return clients.filter((client) => {
      const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
      const haystack = [
        client.name,
        client.company,
        client.email,
        client.projectType,
        client.status,
        client.notes,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return matchesStatus && (!search || haystack.includes(search));
    });
  }, [clients, query, statusFilter]);

  const sortedClients = useMemo(() => {
    const list = [...filteredClients];
    const { key, direction } = sort;
    list.sort((a, b) => {
      let aVal = a[key];
      let bVal = b[key];
      if (key === 'totalValue') {
        aVal = Number(aVal || 0);
        bVal = Number(bVal || 0);
      } else {
        aVal = (aVal || '').toString().toLowerCase();
        bVal = (bVal || '').toString().toLowerCase();
      }
      if (aVal < bVal) return direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [filteredClients, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedClients.length / pageSize));

  useEffect(() => {
    setPage(1);
  }, [query, statusFilter, pageSize]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pagedClients = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedClients.slice(start, start + pageSize);
  }, [sortedClients, page, pageSize]);

  const handleSort = (key) => {
    setSort((prev) => (
      prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    ));
  };

  const handleRowKeyDown = (event, client) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectClient(client);
    }
  };

  const hideBelowClass = (hideBelow) => {
    if (hideBelow === 'md') return 'hidden md:table-cell';
    if (hideBelow === 'lg') return 'hidden lg:table-cell';
    return '';
  };

  return (
    <div className="overflow-hidden border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90">
      <div className="border-b border-[rgba(59,130,246,0.1)] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-cyan-300">Client Registry</p>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Showing {pagedClients.length} of {filteredClients.length}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative min-w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search clients"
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
              {COLUMNS.map((column) => {
                const isSorted = sort.key === column.key;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={isSorted ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
                    className={`px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider ${hideBelowClass(column.hideBelow)}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(column.key)}
                      className="inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {column.label}
                      {isSorted && (
                        sort.direction === 'asc'
                          ? <ChevronUp className="h-3 w-3" aria-hidden="true" />
                          : <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                );
              })}
              <th scope="col" className="relative px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(59,130,246,0.05)]">
            {isLoading && (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={`skeleton-${index}`}>
                  {COLUMNS.map((column) => (
                    <td key={column.key} className={`px-6 py-4 ${hideBelowClass(column.hideBelow)}`}>
                      <div className="h-4 w-full max-w-32 animate-pulse rounded bg-white/[0.06]" />
                    </td>
                  ))}
                  <td className="px-6 py-4" />
                </tr>
              ))
            )}
            {!isLoading && pagedClients.map((client) => (
              <tr
                key={client.id}
                role="button"
                tabIndex={0}
                aria-label={`View client ${client.name}`}
                className="cursor-pointer transition-colors hover:bg-[rgba(59,130,246,0.05)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-inset"
                onClick={() => onSelectClient(client)}
                onKeyDown={(event) => handleRowKeyDown(event, client)}
              >
                <td className="px-6 py-4 text-sm font-semibold text-white">{client.name}</td>
                <td className="hidden px-6 py-4 text-sm text-[#94A3B8] md:table-cell">{client.company || '-'}</td>
                <td className="hidden px-6 py-4 text-sm text-[#94A3B8] lg:table-cell">{client.email}</td>
                <td className="px-6 py-4">
                  <AdminStatusPill status={client.status} />
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-white">{formatCurrency(client.totalValue)}</td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!isLoading && filteredClients.length === 0 && (
        <div className="flex flex-col items-center justify-center p-10 text-center">
          <Users className="h-6 w-6 text-[#94A3B8]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#94A3B8]">No clients match this view</p>
          <p className="mt-1 text-xs text-[#94A3B8]">Adjust search or status filters.</p>
        </div>
      )}

      {!isLoading && filteredClients.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-[rgba(59,130,246,0.1)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-xs text-[#94A3B8]">
            Rows per page
            <select
              value={pageSize}
              onChange={(event) => setPageSize(Number(event.target.value))}
              className="h-9 border border-white/10 bg-[#0B1220] px-2 text-sm text-white outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
            <span>Page {page} of {totalPages}</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={page <= 1}
                className="border border-white/10 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-white transition-colors hover:border-cyan-300/25 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={page >= totalPages}
                className="border border-white/10 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-white transition-colors hover:border-cyan-300/25 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
