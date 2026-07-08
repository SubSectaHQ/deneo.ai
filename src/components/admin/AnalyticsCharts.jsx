import { useMemo } from 'react';
import { Activity, BarChart3, MousePointerClick, Route } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function AnalyticsCharts({ events }) {
  const analytics = useMemo(() => {
    const byDate = {};
    const byPage = {};
    const byEventType = {};

    events.forEach((event) => {
      const parsed = new Date(event.timestamp);
      if (Number.isNaN(parsed.getTime())) return;
      const date = parsed.toLocaleDateString();
      byDate[date] = (byDate[date] || 0) + 1;
      byPage[event.page] = (byPage[event.page] || 0) + 1;
      byEventType[event.eventType] = (byEventType[event.eventType] || 0) + 1;
    });

    return {
      timeline: Object.entries(byDate)
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-30),
      pages: Object.entries(byPage)
        .map(([page, count]) => ({ page, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
      events: Object.entries(byEventType).map(([type, count]) => ({ name: type, value: count })),
      total: events.length,
      pageCount: Object.keys(byPage).length,
      eventTypeCount: Object.keys(byEventType).length,
      topPage: Object.entries(byPage).sort((a, b) => b[1] - a[1])[0]?.[0] || 'No events',
    };
  }, [events]);

  const COLORS = ['#00D4FF', '#3B82F6', '#10B981', '#F59E0B', '#F43F5E'];
  const summaryCards = [
    { label: 'Events', value: analytics.total, icon: Activity, tone: 'text-cyan-300' },
    { label: 'Pages', value: analytics.pageCount, icon: Route, tone: 'text-blue-300' },
    { label: 'Types', value: analytics.eventTypeCount, icon: MousePointerClick, tone: 'text-emerald-300' },
    { label: 'Top Page', value: analytics.topPage, icon: BarChart3, tone: 'text-amber-300' },
  ];

  if (events.length === 0) {
    return (
      <div className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-10 text-center">
        <Activity className="mx-auto h-7 w-7 text-[#475569]" />
        <p className="mt-4 text-sm font-semibold text-[#94A3B8]">No analytics events loaded</p>
        <p className="mt-1 text-xs text-[#475569]">Public events will appear here after the tracker records activity.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <section key={card.label} className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-5">
            <card.icon className={`h-5 w-5 ${card.tone}`} />
            <p className="mt-4 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#64748B]">{card.label}</p>
            <p className="mt-2 truncate text-2xl font-black tracking-normal text-white">{card.value}</p>
          </section>
        ))}
      </div>

      <section className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">Timeline</p>
            <h2 className="mt-2 text-xl font-black text-white">Event Activity</h2>
          </div>
          <p className="text-xs text-[#64748B]">Last 30 dated buckets from loaded events</p>
        </div>
        <div role="img" aria-label={`Line chart of event activity over ${analytics.timeline.length} days, ranging from ${Math.min(...analytics.timeline.map((d) => d.count))} to ${Math.max(...analytics.timeline.map((d) => d.count))} events per day.`}>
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
        <table className="sr-only">
          <caption>Event activity by date</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Event count</th>
            </tr>
          </thead>
          <tbody>
            {analytics.timeline.map((row) => (
              <tr key={row.date}>
                <td>{row.date}</td>
                <td>{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-6">
          <div className="mb-5">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">Pages</p>
            <h2 className="mt-2 text-xl font-black text-white">Top Public Routes</h2>
          </div>
          <div role="img" aria-label={`Bar chart of the top ${analytics.pages.length} public routes by event count.`}>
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
          <table className="sr-only">
            <caption>Top public routes by event count</caption>
            <thead>
              <tr>
                <th scope="col">Page</th>
                <th scope="col">Event count</th>
              </tr>
            </thead>
            <tbody>
              {analytics.pages.map((row) => (
                <tr key={row.page}>
                  <td>{row.page}</td>
                  <td>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="border border-[rgba(59,130,246,0.12)] bg-[#07111F]/90 p-6">
          <div className="mb-5">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-emerald-300">Events</p>
            <h2 className="mt-2 text-xl font-black text-white">Event Distribution</h2>
          </div>
          <div role="img" aria-label={`Pie chart of event distribution across ${analytics.events.length} event types.`}>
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
          <table className="sr-only">
            <caption>Event distribution by type</caption>
            <thead>
              <tr>
                <th scope="col">Event type</th>
                <th scope="col">Count</th>
              </tr>
            </thead>
            <tbody>
              {analytics.events.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
