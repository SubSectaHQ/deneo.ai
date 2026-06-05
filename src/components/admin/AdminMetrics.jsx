import { motion } from 'framer-motion';
import { Banknote, FileClock, Inbox, MessageSquareReply } from 'lucide-react';

export default function AdminMetrics({ metrics }) {
  const cards = [
    { label: 'Total Inquiries', value: metrics.totalInquiries, icon: Inbox, tone: 'text-cyan-300', helper: 'Loaded inquiry records' },
    { label: 'New Queue', value: metrics.newInquiries, icon: MessageSquareReply, tone: 'text-blue-300', helper: 'Needs first review' },
    { label: 'Pending Invoices', value: metrics.pendingInvoices, icon: FileClock, tone: 'text-amber-300', helper: 'Draft or sent' },
    {
      label: 'Paid Invoice Value',
      value: `$${Number(metrics.totalRevenue || 0).toLocaleString()}`,
      icon: Banknote,
      tone: 'text-emerald-300',
      helper: 'From paid records',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, i) => (
        <motion.section
          key={card.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className="group relative overflow-hidden border border-cyan-400/10 bg-[#07111F]/85 p-5 transition-all hover:border-cyan-300/25"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#64748B]">{card.label}</p>
              <p className="mt-3 text-3xl font-black tracking-normal text-white">{card.value}</p>
            </div>
            <div className="border border-white/10 bg-white/[0.04] p-2.5">
              <card.icon className={`h-5 w-5 ${card.tone}`} />
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#64748B]">{card.helper}</p>
        </motion.section>
      ))}
    </div>
  );
}
