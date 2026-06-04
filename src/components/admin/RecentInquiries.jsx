import { Link } from 'react-router-dom';
import { MessageSquare, ArrowUpRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function RecentInquiries({ inquiries }) {
  return (
    <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-black text-white">Recent Inquiries</h2>
        </div>
        <Link to="/admin/inquiries" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold">
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {inquiries.length === 0 ? (
          <p className="text-[#475569] text-sm">No inquiries yet</p>
        ) : (
          inquiries.slice(0, 5).map((inquiry) => (
            <div
              key={inquiry.id}
              className="p-3 bg-[rgba(59,130,246,0.05)] border border-[rgba(59,130,246,0.1)] rounded-lg hover:border-[rgba(0,212,255,0.2)] transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-white text-sm">{inquiry.name}</p>
                  <p className="text-[#94A3B8] text-xs mt-1 line-clamp-1">{inquiry.brief}</p>
                  <p className="text-[#475569] text-xs mt-2">
                    {formatDistanceToNow(new Date(inquiry.created_date), { addSuffix: true })}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    inquiry.status === 'new'
                      ? 'bg-blue-500/10 text-blue-400'
                      : 'bg-emerald-500/10 text-emerald-400'
                  }`}
                >
                  {inquiry.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}