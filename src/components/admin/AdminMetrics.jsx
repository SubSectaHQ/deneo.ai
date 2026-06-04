import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

export default function AdminMetrics({ metrics }) {
  const cards = [
    { label: 'Total Inquiries', value: metrics.totalInquiries, icon: '📧' },
    { label: 'Revenue (Paid)', value: `$${metrics.totalRevenue.toLocaleString()}`, icon: '💰' },
    { label: 'Pending Invoices', value: metrics.pendingInvoices, icon: '📋' },
    { label: 'Conversion Rate', value: `${metrics.conversionRate}%`, icon: '📈' },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-gradient-to-br from-[#070B18] to-[#0D1526] border border-[rgba(59,130,246,0.1)] rounded-xl p-6 hover:border-[rgba(0,212,255,0.2)] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[#94A3B8] text-sm font-semibold">{card.label}</p>
            <span className="text-2xl">{card.icon}</span>
          </div>
          <p className="text-3xl font-black text-white">{card.value}</p>
        </motion.div>
      ))}
    </div>
  );
}