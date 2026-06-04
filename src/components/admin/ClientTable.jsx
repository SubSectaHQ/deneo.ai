import { ChevronRight } from 'lucide-react';

export default function ClientTable({ clients, onSelectClient }) {
  return (
    <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgba(59,130,246,0.1)]">
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Company</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Total Value</th>
              <th className="relative px-6 py-4 text-left text-xs font-black text-[#94A3B8] uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(59,130,246,0.05)]">
            {clients.map((client) => (
              <tr
                key={client.id}
                className="hover:bg-[rgba(59,130,246,0.05)] transition-colors cursor-pointer"
                onClick={() => onSelectClient(client)}
              >
                <td className="px-6 py-4 text-white font-semibold text-sm">{client.name}</td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">{client.company || '-'}</td>
                <td className="px-6 py-4 text-[#94A3B8] text-sm">{client.email}</td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
                      client.status === 'active'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : client.status === 'completed'
                        ? 'bg-blue-500/10 text-blue-400'
                        : 'bg-gray-500/10 text-gray-400'
                    }`}
                  >
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-white font-semibold text-sm">${client.totalValue?.toLocaleString() || '0'}</td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {clients.length === 0 && (
        <div className="p-8 text-center text-[#475569]">No clients found</div>
      )}
    </div>
  );
}