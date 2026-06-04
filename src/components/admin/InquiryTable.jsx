import { formatDistanceToNow } from 'date-fns';
import { ChevronRight } from 'lucide-react';

export default function InquiryTable({ inquiries, onSelectInquiry }) {
  return (
    <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgba(59,130,246,0.1)]">
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider hidden md:table-cell">Organisation</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider hidden md:table-cell">Project Type</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Date</th>
              <th className="relative px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(59,130,246,0.05)]">
            {inquiries.map((inquiry) => (
              <tr
                key={inquiry.id}
                className="hover:bg-[rgba(59,130,246,0.05)] transition-colors cursor-pointer"
                onClick={() => onSelectInquiry(inquiry)}
              >
                <td className="px-6 py-4">
                  <p className="text-white font-semibold text-sm">{inquiry.name}</p>
                  <p className="text-[#475569] text-xs mt-0.5">{inquiry.email}</p>
                </td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm hidden md:table-cell">{inquiry.organisation || '-'}</td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm capitalize hidden md:table-cell">{inquiry.projectType?.replace('_', ' ')}</td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      inquiry.status === 'new'
                        ? 'bg-blue-500/10 text-blue-400'
                        : inquiry.status === 'read'
                        ? 'bg-yellow-500/10 text-yellow-400'
                        : 'bg-emerald-500/10 text-emerald-400'
                    }`}
                  >
                    {inquiry.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">
                  {formatDistanceToNow(new Date(inquiry.created_date.endsWith('Z') ? inquiry.created_date : inquiry.created_date + 'Z'), { addSuffix: true })}
                </td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {inquiries.length === 0 && (
        <div className="p-8 text-center text-[#475569]">No inquiries found</div>
      )}
    </div>
  );
}