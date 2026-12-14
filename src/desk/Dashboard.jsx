import { ArrowRight, ArrowUpRight, CalendarDays, Check, CheckSquare, Clock, FileText, FolderKanban, Plus, Receipt, TrendingUp, Users, Wallet } from 'lucide-react';
import { dashboard, dateLabel, moneyCents } from './operations.js';

const projectName = (project, data) => {
  const client = data.clients.find(item => item.id === project.clientId);
  return client?.company || client?.name || 'Independent project';
};

function Empty({ icon: Icon, title, children, action, onAction }) {
  return <div className="cc-empty">
    <span className="cc-empty-icon"><Icon size={22} /></span>
    <h3>{title}</h3><p>{children}</p>
    {action && <button className="secondary" onClick={onAction}>{action}<ArrowRight size={15} /></button>}
  </div>;
}

export default function Dashboard({ data, day, onNavigate, onOpenDeal, onTarget, onCompleteTask, busy, cloud }) {
  const summary = dashboard(data, day);
  const currentMonth = new Intl.DateTimeFormat('en-AU', { month: 'long', timeZone: 'Australia/Brisbane' }).format(new Date());
  const projects = data.projects.filter(item => !['Complete', 'On hold'].includes(item.status))
    .sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999')).slice(0, 4);
  const cash = summary.cashflow;
  const high = Math.max(1, ...cash.flatMap(row => [row.receivedCents, row.expensesCents]));
  const pipelineMax = Math.max(1, ...summary.stages.map(row => row.count));
  const noRecords = !data.deals.length && !data.clients.length && !data.projects.length && !data.workTasks.length;
  const metrics = [
    { label: 'Collected this month', value: moneyCents(summary.monthReceivedCents), detail: currentMonth + ' · recorded payments', icon: Wallet, action: () => onNavigate('finance', 'cashflow') },
    { label: 'Awaiting payment', value: moneyCents(summary.invoiceOutstandingCents), detail: summary.overdueInvoiceCents ? moneyCents(summary.overdueInvoiceCents) + ' overdue' : 'Across issued invoices', icon: Receipt, urgent: !!summary.overdueInvoiceCents, action: () => onNavigate('finance', 'invoices') },
    { label: 'Open quotes', value: moneyCents(summary.openQuoteCents), detail: summary.openQuoteCount + ' issued ' + (summary.openQuoteCount === 1 ? 'quote' : 'quotes'), icon: FileText, action: () => onNavigate('finance', 'quotes') },
    { label: 'Active projects', value: summary.activeProjectCount, detail: summary.openTaskCount + ' open tasks across the desk', icon: FolderKanban, action: () => onNavigate('projects') },
  ];
  return <div className="cc-dashboard">
    <section className="cc-focus">
      <div className="cc-focus-copy">
        <span className="cc-kicker"><span className="cc-status-dot" />Your working day</span>
        <h2>{summary.overdueTaskCount || summary.overdueInvoiceCents ? 'Bring the important work forward.' : 'A clear view of what comes next.'}</h2>
        <p>{noRecords ? 'Bring enquiries, clients and delivery into one place. Start with a real enquiry or add the work you already have.' :
          summary.dueTodayCount ? summary.dueTodayCount + (summary.dueTodayCount === 1 ? ' item is due today. ' : ' items are due today. ') + 'Your priorities below bring together the work that needs attention.' :
            'Track the next action, keep delivery moving and see where money stands.'}</p>
      </div>
      <div className="cc-focus-actions">
        <button onClick={() => onOpenDeal('new')}><Plus size={17} />New opportunity</button>
        <button className="secondary" onClick={() => onNavigate('tasks', 'new')}><CheckSquare size={16} />Add a task</button>
      </div>
    </section>

    <div className="cc-metrics">
      {metrics.map(({ label, value, detail, icon: Icon, urgent, action }) => <button key={label} className={'cc-metric' + (urgent ? ' is-urgent' : '')} onClick={action}>
        <span className="cc-metric-label"><Icon size={17} />{label}<ArrowUpRight size={14} /></span>
        <strong>{value}</strong><small>{detail}</small>
      </button>)}
    </div>
    {!!summary.reviewCount && <div className="cc-notice" role="status"><FileText size={18} /><span>{summary.reviewCount} financial records need review before they can be included in totals.</span><button className="text-button" onClick={() => onNavigate('finance')}>Review records<ArrowRight size={14} /></button></div>}

    {noRecords && <section className="cc-onboarding">
      <div><span className="cc-kicker">Set your starting point</span><h2>Build the desk around your business.</h2><p>Saved records appear throughout the dashboard, agenda and finance view.</p></div>
      <button className="secondary" onClick={() => onNavigate('inbox')}><span className="cc-step">01</span><span><strong>Review website enquiries</strong><small>{cloud ? 'Your owner inbox is connected' : 'Connect your owner inbox to load requests'}</small></span><ArrowRight size={16} /></button>
      <button className="secondary" onClick={() => onNavigate('clients', 'new')}><span className="cc-step">02</span><span><strong>Add an existing client</strong><small>Keep contacts and their work together</small></span><ArrowRight size={16} /></button>
      <button className="secondary" onClick={() => onNavigate('projects', 'new')}><span className="cc-step">03</span><span><strong>Plan the next delivery</strong><small>Dates, milestones and next actions</small></span><ArrowRight size={16} /></button>
    </section>}

    <div className="cc-overview-grid">
      <section className="desk-card cc-priorities">
        <div className="cc-section-head"><div><span className="cc-kicker">Next actions</span><h2>Priorities</h2></div><button className="text-button" onClick={() => onNavigate('agenda')}>View agenda<ArrowRight size={14} /></button></div>
        {summary.priorities.length ? <div className="cc-priority-list">{summary.priorities.map(item => <div className={'cc-priority' + (item.date < summary.date ? ' is-overdue' : '')} key={item.id}>
          <span className="cc-priority-mark">{item.type === 'Invoice' ? <Receipt size={17} /> : item.time ? <CalendarDays size={17} /> : <Clock size={17} />}</span>
          <button className="cc-priority-main" onClick={() => onTarget(item.target)}><span className="cc-item-meta">{item.type} · {item.time || dateLabel(item.date)}</span><strong>{item.title}</strong>{item.detail && <small>{item.detail}</small>}</button>
          {item.target?.section === 'tasks' ? <button className="cc-icon-button secondary" disabled={busy} title="Mark task done" aria-label={'Mark ' + item.title + ' done'} onClick={() => onCompleteTask(item.target.id)}><Check size={17} /></button> : <button className="cc-icon-button secondary" aria-label={'Open ' + item.title} onClick={() => onTarget(item.target)}><ArrowUpRight size={17} /></button>}
        </div>)}</div> : <Empty icon={CheckSquare} title="Nothing is waiting on a due date." action="Add your next task" onAction={() => onNavigate('tasks', 'new')}>Give the next piece of work a date and it will appear here.</Empty>}
      </section>

      <section className="desk-card cc-project-pulse">
        <div className="cc-section-head"><div><span className="cc-kicker">Delivery</span><h2>Project pulse</h2></div><button className="text-button" onClick={() => onNavigate('projects')}>All projects<ArrowRight size={14} /></button></div>
        {projects.length ? <div className="cc-project-list">{projects.map(project => {
          const milestones = project.milestones || [];
          const complete = milestones.filter(item => item.done).length;
          return <button className="cc-project-row" key={project.id} onClick={() => onNavigate('projects', project.id)}>
            <div className="cc-project-row-top"><span className={'cc-badge' + (project.status === 'Waiting' ? ' warning' : '')}>{project.status}</span><small>{project.dueDate ? dateLabel(project.dueDate) : 'Set target date'}</small></div>
            <strong>{project.title}</strong><small>{projectName(project, data)}</small>
            {milestones.length ? <><div className="cc-progress" role="progressbar" aria-label={project.title + ' milestones'} aria-valuenow={complete} aria-valuemin={0} aria-valuemax={milestones.length}><span style={{ width: (complete / milestones.length * 100) + '%' }} /></div><span className="cc-item-meta">{complete} of {milestones.length} milestones complete</span></> : <span className="cc-item-meta">Add milestones to track delivery</span>}
            {project.next && <p>{project.next}</p>}
          </button>;
        })}</div> : <Empty icon={FolderKanban} title="Your delivery workspace is ready." action="Plan a project" onAction={() => onNavigate('projects', 'new')}>Create a project here or start one from a won opportunity.</Empty>}
      </section>

      <section className="desk-card cc-cash-card">
        <div className="cc-section-head"><div><span className="cc-kicker">Recorded cash</span><h2>Money in and out</h2></div><button className="text-button" onClick={() => onNavigate('finance', 'cashflow')}>Finance<ArrowRight size={14} /></button></div>
        <div className="cc-cash-summary"><div><span>{currentMonth} net cash</span><strong>{moneyCents(summary.monthNetCents)}</strong></div><p>Recorded receipts less paid expenses. Quotes and unpaid invoices are kept separate.</p></div>
        <div className="cc-chart" role="img" aria-label="Recorded receipts and paid expenses for the last six months. Exact values are listed below.">
          {cash.map(row => <div key={row.month} className="cc-chart-column"><div className="cc-chart-bars"><span title={row.label + ' receipts ' + moneyCents(row.receivedCents)} style={{ height: (row.receivedCents / high * 100) + '%' }} /><span title={row.label + ' paid expenses ' + moneyCents(row.expensesCents)} style={{ height: (row.expensesCents / high * 100) + '%' }} /></div><small>{row.label}</small></div>)}
        </div>
        <div className="cc-chart-legend"><span><i />Receipts</span><span><i />Paid expenses</span></div>
        <details className="cc-chart-table"><summary>Monthly figures</summary><div className="desk-scroll"><table><thead><tr><th>Month</th><th>Receipts</th><th>Paid expenses</th><th>Net cash</th></tr></thead><tbody>{cash.map(row => <tr key={row.month}><th scope="row">{row.month}</th><td>{moneyCents(row.receivedCents)}</td><td>{moneyCents(row.expensesCents)}</td><td>{moneyCents(row.netCents)}</td></tr>)}</tbody></table></div></details>
      </section>

      <section className="desk-card cc-pipeline-card">
        <div className="cc-section-head"><div><span className="cc-kicker">New business</span><h2>Pipeline</h2></div><button className="text-button" onClick={() => onNavigate('pipeline')}>Open pipeline<ArrowRight size={14} /></button></div>
        <div className="cc-funnel">{summary.stages.map(row => <button key={row.stage} className="cc-funnel-row" onClick={() => onNavigate('pipeline', { stage: row.stage })}><span>{row.stage}</span><span className="cc-funnel-track"><i style={{ width: (row.count / pipelineMax * 100) + '%' }} /></span><strong>{row.count}</strong></button>)}</div>
        <div className="cc-support-summary"><TrendingUp size={18} /><div><strong>{moneyCents(summary.recurringCents)} / month</strong><span>Agreed support on won and delivered work</span></div></div>
      </section>

      <section className="desk-card cc-activity-card">
        <div className="cc-section-head"><div><span className="cc-kicker">Workspace history</span><h2>Recent activity</h2></div><span className="cc-badge">Saved actions</span></div>
        {summary.recentActivity.length ? <ol className="cc-activity">{summary.recentActivity.slice(0, 7).map(item => <li key={item.id}><span className="cc-activity-dot" /><div>{item.target?.section ? <button className="text-button" onClick={() => onTarget(item.target)}>{item.text}</button> : <strong>{item.text}</strong>}<time>{dateLabel(item.date || item.at)}</time></div></li>)}</ol> : <p className="cc-empty-inline">Your saved actions will appear here as you work.</p>}
      </section>

      <section className="desk-card cc-quick-card">
        <span className="cc-kicker">Keep things moving</span><h2>Start something useful</h2>
        <button className="cc-quick-link" onClick={() => onNavigate('clients', 'new')}><Users size={19} /><span><strong>Add a client</strong><small>One place for their contacts and projects</small></span><ArrowRight size={15} /></button>
        <button className="cc-quick-link" onClick={() => onNavigate('finance', 'new-expense')}><Receipt size={19} /><span><strong>Record an expense</strong><small>Keep cash figures grounded in actual entries</small></span><ArrowRight size={15} /></button>
        <button className="cc-quick-link" onClick={() => onNavigate('tools', 'research')}><FileText size={19} /><span><strong>Review prospect research</strong><small>Import tailored proposals for private review</small></span><ArrowRight size={15} /></button>
      </section>
    </div>
  </div>;
}
