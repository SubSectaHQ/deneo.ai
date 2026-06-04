import { useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function AnalyticsCharts({ events }) {
  const analytics = useMemo(() => {
    // Group by date
    const byDate = {};
    const byPage = {};
    const byEventType = {};

    events.forEach((event) => {
      const date = new Date(event.timestamp).toLocaleDateString();
      byDate[date] = (byDate[date] || 0) + 1;
      byPage[event.page] = (byPage[event.page] || 0) + 1;
      byEventType[event.eventType] = (byEventType[event.eventType] || 0) + 1;
    });

    return {
      timeline: Object.entries(byDate)
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(-30),
      pages: Object.entries(byPage)
        .map(([page, count]) => ({ page, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
      events: Object.entries(byEventType).map(([type, count]) => ({ name: type, value: count })),
    };
  }, [events]);

  const COLORS = ['#00D4FF', '#3B82F6', '#10B981', '#F59E0B', '#F43F5E'];

  return (
    <div className="space-y-8">
      {/* Timeline */}
      <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl p-6">
        <h2 className="text-xl font-black text-white mb-4">Page Views (Last 30 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analytics.timeline}>
            <CartesianGrid stroke="rgba(59,130,246,0.1)" />
            <XAxis stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip
              contentStyle={{ background: '#070B18', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '8px' }}
              labelStyle={{ color: '#fff' }}
            />
            <Line type="monotone" dataKey="count" stroke="#00D4FF" strokeWidth={2} dot={{ fill: '#00D4FF' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Top Pages */}
        <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl p-6">
          <h2 className="text-xl font-black text-white mb-4">Top Pages</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.pages}>
              <CartesianGrid stroke="rgba(59,130,246,0.1)" />
              <XAxis dataKey="page" stroke="#94A3B8" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#94A3B8" />
              <Tooltip
                contentStyle={{ background: '#070B18', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Event Types */}
        <div className="bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl p-6">
          <h2 className="text-xl font-black text-white mb-4">Event Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={analytics.events} cx="50%" cy="50%" labelLine={false} label={(e) => e.name} outerRadius={100} fill="#8884d8" dataKey="value">
                {analytics.events.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#070B18', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}