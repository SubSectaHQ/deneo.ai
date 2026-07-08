import { motion } from 'framer-motion';
import { FileClock, Inbox, Users } from 'lucide-react';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

const BOARD_CONFIG = [
  {
    title: 'Inquiry Pipeline',
    eyebrow: 'Intake',
    icon: Inbox,
    recordsKey: 'inquiries',
    statuses: ['new', 'read', 'responded'],
    getTitle: (item) => item.name || 'Unnamed inquiry',
    getDetail: (item) => item.projectType?.replace(/_/g, ' ') || item.email || 'No project type',
  },
  {
    title: 'Invoice Pipeline',
    eyebrow: 'Billing',
    icon: FileClock,
    recordsKey: 'invoices',
    statuses: ['draft', 'sent', 'paid', 'overdue'],
    getTitle: (item) => item.invoiceNumber || 'Invoice',
    getDetail: (item) => item.projectName || `$${Number(item.amount || 0).toLocaleString()}`,
  },
  {
    title: 'Client Pipeline',
    eyebrow: 'Relationships',
    icon: Users,
    recordsKey: 'clients',
    statuses: ['lead', 'active', 'completed', 'inactive'],
    getTitle: (item) => item.name || item.company || 'Client',
    getDetail: (item) => item.company || item.projectType?.replace(/_/g, ' ') || item.email || 'No company',
  },
];

export default function AdminPipelineBoard({ inquiries = [], invoices = [], clients = [] }) {
  const records = { inquiries, invoices, clients };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
            Operations Map
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-normal text-white">Pipeline Summary</h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-[#94A3B8]">
          Read-only status distribution from the loaded private records, grouped by stage. Not a drag-and-drop board — manage individual records in the tables below.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {BOARD_CONFIG.map((board, boardIndex) => {
          const Icon = board.icon;
          const source = records[board.recordsKey] || [];

          return (
            <motion.div
              key={board.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: boardIndex * 0.07 }}
              className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-5"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em] text-[#64748B]">
                    {board.eyebrow}
                  </p>
                  <h3 className="mt-2 text-lg font-black text-white">{board.title}</h3>
                </div>
                <div className="border border-cyan-400/20 bg-cyan-400/[0.06] p-2">
                  <Icon className="h-5 w-5 text-cyan-300" />
                </div>
              </div>

              <div className="space-y-3">
                {board.statuses.map((status) => {
                  const matches = source.filter((item) => item.status === status);
                  const preview = matches.slice(0, 2);

                  return (
                    <div key={status} className="border border-white/10 bg-white/[0.03] p-3">
                      <div className="flex items-center justify-between gap-3">
                        <AdminStatusPill status={status} />
                        <span className="font-mono text-sm font-black text-white">{matches.length}</span>
                      </div>
                      {preview.length > 0 ? (
                        <div className="mt-3 space-y-2">
                          {preview.map((item) => (
                            <div key={item.id || `${status}-${board.getTitle(item)}`} className="border-l border-cyan-400/20 pl-3">
                              <p className="truncate text-sm font-semibold text-white">{board.getTitle(item)}</p>
                              <p className="mt-0.5 truncate text-xs capitalize text-[#64748B]">{board.getDetail(item)}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-[#475569]">No records in this state.</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
