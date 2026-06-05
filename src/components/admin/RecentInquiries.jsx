import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import AdminStatusPill from '@/components/admin/AdminStatusPill';

const formatCreatedDate = (value) => {
  if (!value) return 'No date';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Invalid date';
  return formatDistanceToNow(date, { addSuffix: true });
};

export default function RecentInquiries({ inquiries }) {
  return (
    <section className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="border border-cyan-400/20 bg-cyan-400/[0.06] p-2">
            <MessageSquare className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Recent Inquiries</h2>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#64748B]">Latest intake signals</p>
          </div>
        </div>
        <Link to="/admin/inquiries" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {inquiries.length === 0 ? (
          <p className="border border-white/10 bg-white/[0.03] p-4 text-sm text-[#475569]">No inquiries yet</p>
        ) : (
          inquiries.slice(0, 5).map((inquiry) => (
            <div
              key={inquiry.id}
              className="border border-[rgba(59,130,246,0.1)] bg-[rgba(59,130,246,0.04)] p-4 transition-all hover:border-[rgba(0,212,255,0.2)]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-white text-sm">{inquiry.name}</p>
                  <p className="text-[#94A3B8] text-xs mt-1 line-clamp-1">{inquiry.brief}</p>
                  <p className="text-[#475569] text-xs mt-2">
                    {formatCreatedDate(inquiry.created_date)}
                  </p>
                </div>
                <AdminStatusPill status={inquiry.status} />
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
