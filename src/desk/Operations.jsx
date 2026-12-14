import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowUpRight, Building2, CalendarCheck2, CalendarDays,
  Check, CheckCircle2, ChevronRight, Circle, Clock3, Download,
  ExternalLink, Flag, FolderKanban, ListChecks, Mail, Plus,
  Search, Trash2, Users, X,
} from 'lucide-react';
import { calendar, today } from './pipeline.js';
import {
  CLIENT_STATUSES, PROJECT_STATUSES, TASK_STATUSES, PRIORITIES,
  newClient, newProject, newTask, saveClient, saveProject, saveTask,
  setTaskStatus, agendaItems, safeLink, dateLabel, moneyCents,
} from './operations.js';
import './operations.css';

const clientName = client => client?.company || client?.name || 'Client';
const dealName = deal => deal?.organisation || deal?.name || 'Opportunity';
const searchText = value => String(value || '').trim().toLocaleLowerCase('en-AU');
const clone = value => JSON.parse(JSON.stringify(value));
const uuid = () => crypto.randomUUID();
const activeProject = project => !['Complete', 'On hold'].includes(project.status);
const taskOpen = task => task.status !== 'Done';
const pastDue = (date, complete = false) => !!date && date < today() && !complete;
const progress = project => {
  const rows = Array.isArray(project.milestones) ? project.milestones : [];
  return { total: rows.length, done: rows.filter(item => item.done).length };
};
const shortUpdated = value => {
  const parsed = new Date(value);
  return Number.isFinite(parsed.getTime())
    ? new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'Australia/Brisbane' }).format(parsed)
    : '';
};
const plusDays = (day, amount) => {
  const parsed = new Date(day + 'T12:00:00Z');
  parsed.setUTCDate(parsed.getUTCDate() + amount);
  return parsed.toISOString().slice(0, 10);
};
const priorityRank = { High: 0, Normal: 1, Low: 2 };
const emptyCollection = [];

function InputField({ label, value, onChange, type = 'text', help, ...props }) {
  return <label className="desk-field ops-field">
    <span>{label}</span>
    {type === 'textarea'
      ? <textarea rows={4} autoComplete="off" value={value ?? ''} onChange={event => onChange(event.target.value)} {...props} />
      : <input type={type} autoComplete="off" value={value ?? ''} onChange={event => onChange(event.target.value)} {...props} />}
    {help && <small>{help}</small>}
  </label>;
}

function SelectField({ label, value, onChange, children, ...props }) {
  return <label className="desk-field ops-field"><span>{label}</span>
    <select value={value || ''} onChange={event => onChange(event.target.value)} {...props}>{children}</select>
  </label>;
}

function StatusPill({ status }) {
  const tone = ['Done', 'Complete', 'Active'].includes(status) ? 'good'
    : ['Waiting', 'On hold', 'High', 'Overdue'].includes(status) ? 'attention'
      : ['In progress', 'Review', 'Planned'].includes(status) ? 'blue' : 'quiet';
  return <span className={'ops-pill ops-pill--' + tone}>{status}</span>;
}

function SearchField({ label, value, onChange, placeholder }) {
  return <label className="ops-search">
    <span className="ops-sr">{label}</span><Search size={17} aria-hidden="true" />
    <input type="search" value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder || label} />
  </label>;
}

function EmptyState({ icon: Icon, title, children, action, label }) {
  return <section className="desk-card ops-empty">
    <span className="ops-empty-icon"><Icon size={26} aria-hidden="true" /></span>
    <h2>{title}</h2><p>{children}</p>
    {action && <button type="button" onClick={action}><Plus size={16} aria-hidden="true" />{label}</button>}
  </section>;
}

function StatStrip({ items }) {
  return <div className="ops-stats">{items.map(item => <div key={item.label}>
    <span>{item.label}</span><strong>{item.value}</strong>
    {item.detail && <small>{item.detail}</small>}
  </div>)}</div>;
}

function EditorHeading({ title, kind, editor, busy, children }) {
  return <header className="ops-editor-heading">
    <div><span className="ops-kicker">{kind}</span><h2 tabIndex={-1} ref={editor.heading}>{title}</h2>{children}</div>
    <button type="button" className="secondary ops-icon-button" onClick={editor.close} disabled={busy} aria-label={'Close ' + kind.toLowerCase()}>
      <X size={18} aria-hidden="true" />
    </button>
  </header>;
}

function EditorActions({ editor, busy, label, existing }) {
  return <div className="ops-editor-actions">
    <button type="submit" disabled={busy || (existing && !editor.dirty)}><Check size={17} aria-hidden="true" />{busy ? 'Saving…' : label}</button>
    <span className={editor.dirty ? 'ops-save-note is-unsaved' : 'ops-save-note'}>
      {editor.dirty ? 'Unsaved changes' : existing ? 'Up to date' : 'Not saved yet'}
    </span>
    <button type="button" className="secondary ops-close-link" disabled={busy} onClick={editor.close}>Close</button>
  </div>;
}

/**
 * Editors hold only in-memory working copies. A successful parent commit is the
 * only point at which their baseline moves; failures leave every field intact.
 */
function useRecordEditor({
  records, factory, save, collection, kind, onCommit, busy,
  onDirty, focusId, onFocusHandled, extraDirty = false, resetExtra,
}) {
  const [form, setForm] = useState(null);
  const [baseline, setBaseline] = useState('');
  const [error, setError] = useState('');
  const heading = useRef(null);
  const handled = useRef(null);
  const callbacks = useRef({ onDirty, onFocusHandled, resetExtra });
  callbacks.current = { onDirty, onFocusHandled, resetExtra };
  const dirty = !!form && JSON.stringify(form) !== baseline;
  const allDirty = dirty || extraDirty;

  useEffect(() => {
    callbacks.current.onDirty?.(allDirty);
    return () => callbacks.current.onDirty?.(false);
  }, [allDirty]);

  useEffect(() => {
    if (!focusId) { handled.current = null; return; }
    if (handled.current === focusId) return;
    handled.current = focusId;
    let candidate;
    if (focusId === 'new') candidate = factory();
    else if (typeof focusId === 'object' && focusId.create) {
      const seed = { ...focusId };
      delete seed.create;
      candidate = factory(seed);
    } else candidate = records.find(record => record.id === focusId);
    if (candidate) {
      const copy = clone(candidate);
      setForm(copy);
      setBaseline(JSON.stringify(copy));
      setError('');
      callbacks.current.resetExtra?.();
    } else {
      setError('This ' + kind.toLowerCase() + ' is no longer available. Choose another record.');
    }
    callbacks.current.onFocusHandled?.();
  }, [focusId, records, factory, kind]);

  useEffect(() => {
    if (form?.id) heading.current?.focus();
  }, [form?.id]);

  function canLeave() {
    return !allDirty || window.confirm('Discard the unsaved changes before leaving this ' + kind.toLowerCase() + '?');
  }

  function accept(record) {
    const copy = clone(record);
    setForm(copy); setBaseline(JSON.stringify(copy)); setError('');
  }

  function open(record) {
    if (busy || !canLeave()) return false;
    callbacks.current.resetExtra?.();
    accept(record);
    return true;
  }

  function close() {
    if (busy || !canLeave()) return;
    callbacks.current.resetExtra?.();
    setForm(null); setBaseline(''); setError('');
  }

  function patch(change) {
    setError('');
    setForm(current => ({ ...current, ...change }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!form || busy) return;
    setError('');
    let saved, validationError;
    try {
      const ok = await onCommit(current => {
        try {
          const next = save(current, form);
          saved = next[collection].find(record => record.id === form.id);
          return next;
        } catch (problem) { validationError = problem; throw problem; }
      }, kind + ' saved on this device.');
      if (ok && saved) accept(saved);
      else setError(validationError?.message || 'Your changes are still here. The record could not be saved.');
    } catch (problem) { setError(problem.message || 'The record could not be saved.'); }
  }

  return { form, dirty, error, heading, open, close, patch, submit, accept, setError };
}

function RelatedList({ title, count, children, empty, action, actionLabel }) {
  return <section className="ops-related-section">
    <div className="ops-section-heading"><h3>{title}<span>{count}</span></h3>
      {action && <button type="button" className="secondary ops-small-button" onClick={action}><Plus size={14} aria-hidden="true" />{actionLabel}</button>}
    </div>
    {count ? <div className="ops-related-list">{children}</div> : <p className="ops-inline-empty">{empty}</p>}
  </section>;
}

export function ClientsPage({
  data, onCommit, busy, onOpenDeal, onNavigate, focusId, onFocusHandled, onDirty,
}) {
  const clients = data.clients || emptyCollection;
  const projects = data.projects || emptyCollection;
  const tasks = data.workTasks || emptyCollection;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const editor = useRecordEditor({
    records: clients, factory: newClient, save: saveClient, collection: 'clients',
    kind: 'Client', onCommit, busy, onDirty, focusId, onFocusHandled,
  });
  const form = editor.form;
  const existing = form && clients.some(client => client.id === form.id);
  const matches = useMemo(() => clients.filter(client =>
    (filter === 'All' || client.status === filter) &&
    searchText([client.company, client.name, client.email, client.notes].join(' ')).includes(searchText(query)))
    .sort((a, b) => clientName(a).localeCompare(clientName(b))), [clients, filter, query]);
  const linkedProjects = form ? projects.filter(project => project.clientId === form.id) : [];
  const linkedDeals = form ? data.deals.filter(deal => deal.clientId === form.id ||
    linkedProjects.some(project => project.dealId === deal.id)) : [];
  const linkedTasks = form ? tasks.filter(task => taskOpen(task) && (task.clientId === form.id ||
    linkedProjects.some(project => project.id === task.projectId))) : [];
  const openNew = () => editor.open(newClient());

  return <div className="ops-page">
    <div className="ops-page-intro"><p>Keep the relationship, the work and the next conversation together.</p>
      <button type="button" onClick={openNew} disabled={busy}><Plus size={17} aria-hidden="true" />New client</button>
    </div>
    <StatStrip items={[
      { label: 'Client records', value: clients.length },
      { label: 'Active relationships', value: clients.filter(client => client.status === 'Active').length },
      { label: 'Projects in motion', value: projects.filter(activeProject).length },
    ]} />
    {editor.error && !form && <p role="alert">{editor.error}</p>}
    <div className={'ops-layout' + (form ? ' is-editing' : '')}>
      <section className="ops-browser" aria-label="Client directory">
        <div className="ops-toolbar">
          <SearchField label="Search clients" value={query} onChange={setQuery} placeholder="Name, business or email" />
          <SelectField label="Relationship" value={filter} onChange={setFilter}>
            {['All', ...CLIENT_STATUSES].map(status => <option key={status}>{status}</option>)}
          </SelectField>
        </div>
        {!matches.length ? <EmptyState icon={Users} title={clients.length ? 'No matching clients' : 'Your client relationships start here'}
          action={clients.length ? () => { setQuery(''); setFilter('All'); } : openNew}
          label={clients.length ? 'Clear filters' : 'Add a client'}>
          {clients.length ? 'Try another name or relationship status.' : 'Add a client now, or create a linked client and project when an opportunity is won.'}
        </EmptyState> : <div className="ops-client-grid">
          {matches.map(client => {
            const count = projects.filter(project => project.clientId === client.id && activeProject(project)).length;
            return <button type="button" key={client.id} className={'ops-card ops-client-card' + (form?.id === client.id ? ' is-selected' : '')}
              onClick={() => editor.open(client)} aria-pressed={form?.id === client.id} disabled={busy}>
              <div className="ops-card-top"><span className="ops-avatar">{clientName(client).split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()}</span>
                <StatusPill status={client.status} /></div>
              <strong>{clientName(client)}</strong>
              <span className="ops-card-subtitle">{client.company && client.name ? client.name : client.email || 'Add a contact'}</span>
              {client.company && client.name && client.email && <span className="ops-card-email">{client.email}</span>}
              <div className="ops-card-foot"><span><FolderKanban size={14} aria-hidden="true" />{count} active {count === 1 ? 'project' : 'projects'}</span>
                <ChevronRight size={17} aria-hidden="true" /></div>
            </button>;
          })}
        </div>}
      </section>
      {form && <section className="desk-card ops-editor" aria-label="Client profile">
        <form onSubmit={editor.submit} autoComplete="off">
          <EditorHeading title={clientName(form) === 'Client' ? 'New client' : clientName(form)} kind="Client profile" editor={editor} busy={busy}>
            {existing && <p>Updated {shortUpdated(form.updatedAt) || 'in this workspace'} · {linkedProjects.length} linked {linkedProjects.length === 1 ? 'project' : 'projects'}</p>}
          </EditorHeading>
          {editor.error && <p role="alert">{editor.error}</p>}
          <div className="desk-grid ops-form-grid">
            <InputField label="Business name" value={form.company} onChange={company => editor.patch({ company })} maxLength={200} />
            <InputField label="Contact name" value={form.name} onChange={name => editor.patch({ name })} maxLength={150} />
            <InputField label="Email" type="email" value={form.email} onChange={email => editor.patch({ email })} maxLength={254} />
            <InputField label="Phone" type="tel" value={form.phone} onChange={phone => editor.patch({ phone })} maxLength={60} />
            <InputField label="Website" type="url" value={form.website} onChange={website => editor.patch({ website })} placeholder="https://" maxLength={2000} />
            <SelectField label="Relationship" value={form.status} onChange={status => editor.patch({ status })}>
              {CLIENT_STATUSES.map(status => <option key={status}>{status}</option>)}
            </SelectField>
          </div>
          {!existing && <p className="ops-form-help">Add a business name or a contact name. Opportunities keep their own reviewed contact details and email permissions.</p>}
          <InputField label="Relationship notes" type="textarea" value={form.notes} onChange={notes => editor.patch({ notes })} maxLength={20000}
            placeholder="What matters to this client, useful context and decisions to remember." />
          <EditorActions editor={editor} busy={busy} label="Save client" existing={existing} />
        </form>
        {existing && <>
          <div className="ops-context-actions">
            <button type="button" className="secondary" disabled={busy || editor.dirty}
              onClick={() => onNavigate('pipeline', { create: true, clientId: form.id })}><Plus size={15} aria-hidden="true" />New opportunity</button>
            <button type="button" className="secondary" disabled={busy || editor.dirty}
              onClick={() => onNavigate('projects', { create: true, clientId: form.id })}><FolderKanban size={15} aria-hidden="true" />New project</button>
            <button type="button" className="secondary" disabled={busy || editor.dirty}
              onClick={() => onNavigate('tasks', { create: true, clientId: form.id })}><ListChecks size={15} aria-hidden="true" />New task</button>
            {safeLink(form.website) && <a href={safeLink(form.website)} target="_blank" rel="noreferrer">Website <ExternalLink size={14} aria-hidden="true" /></a>}
          </div>
          {editor.dirty && <p className="ops-form-help">Save or close your changes before opening linked work.</p>}
          <RelatedList title="Projects" count={linkedProjects.length} empty="No projects linked to this client yet.">
            {linkedProjects.map(project => <button type="button" className="ops-related-row" key={project.id} disabled={busy || editor.dirty}
              onClick={() => onNavigate('projects', project.id)}>
              <FolderKanban size={16} aria-hidden="true" /><span><strong>{project.title}</strong><small>{project.next || (project.dueDate ? 'Target ' + dateLabel(project.dueDate) : 'Set the next delivery step')}</small></span>
              <StatusPill status={project.status} /><ChevronRight size={16} aria-hidden="true" />
            </button>)}
          </RelatedList>
          <RelatedList title="Opportunities" count={linkedDeals.length} empty="Create an opportunity to track scope, quotes and the client conversation.">
            {linkedDeals.map(deal => <button type="button" className="ops-related-row" key={deal.id} disabled={busy || editor.dirty}
              onClick={() => onOpenDeal(deal.id)}>
              <Building2 size={16} aria-hidden="true" /><span><strong>{dealName(deal)}</strong><small>{deal.next || deal.brief || 'Open the opportunity'}</small></span>
              <StatusPill status={deal.stage} /><ChevronRight size={16} aria-hidden="true" />
            </button>)}
          </RelatedList>
          <RelatedList title="Open actions" count={linkedTasks.length} empty="No open tasks linked to this client.">
            {linkedTasks.slice(0, 6).map(task => <button type="button" className="ops-related-row" key={task.id} disabled={busy || editor.dirty}
              onClick={() => onNavigate('tasks', task.id)}>
              <ListChecks size={16} aria-hidden="true" /><span><strong>{task.title}</strong><small>{task.due ? dateLabel(task.due) : 'No due date'}</small></span>
              <StatusPill status={task.status} /><ChevronRight size={16} aria-hidden="true" />
            </button>)}
            {linkedTasks.length > 6 && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onNavigate('tasks')}>Open all tasks</button>}
          </RelatedList>
        </>}
      </section>}
    </div>
  </div>;
}

function ProjectProgress({ project }) {
  const { done, total } = progress(project);
  return <div className="ops-project-progress">
    <div><span>Milestones</span><strong>{total ? done + ' / ' + total : 'None added'}</strong></div>
    <div className="ops-progress-track" role="progressbar" aria-label={'Milestones for ' + project.title}
      aria-valuemin={0} aria-valuemax={Math.max(total, 1)} aria-valuenow={done}
      aria-valuetext={total ? done + ' of ' + total + ' complete' : 'No milestones added'}>
      <span style={{ width: (total ? done / total * 100 : 0) + '%' }} />
    </div>
  </div>;
}

export function ProjectsPage({
  data, onCommit, busy, onOpenDeal, onNavigate, focusId, onFocusHandled, onDirty,
}) {
  const projects = data.projects || emptyCollection;
  const clients = data.clients || emptyCollection;
  const tasks = data.workTasks || emptyCollection;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Current');
  const editor = useRecordEditor({
    records: projects, factory: newProject, save: saveProject, collection: 'projects',
    kind: 'Project', onCommit, busy, onDirty, focusId, onFocusHandled,
  });
  const form = editor.form;
  const existing = form && projects.some(project => project.id === form.id);
  const matches = useMemo(() => projects.filter(project =>
    (filter === 'All' || (filter === 'Current' ? project.status !== 'Complete' : project.status === filter)) &&
    searchText([project.title, project.brief, project.next, clientName(clients.find(client => client.id === project.clientId))].join(' ')).includes(searchText(query)))
    .sort((a, b) => Number(b.status !== 'Complete' && pastDue(b.dueDate)) - Number(a.status !== 'Complete' && pastDue(a.dueDate)) ||
      (a.dueDate || '9999').localeCompare(b.dueDate || '9999') || a.title.localeCompare(b.title)), [projects, clients, filter, query]);
  const projectTasks = form ? tasks.filter(task => task.projectId === form.id) : [];
  const sourceDeal = form ? data.deals.find(deal => deal.id === form.dealId) : null;
  const openNew = () => editor.open(newProject());

  function patchMilestone(id, change) {
    editor.patch({ milestones: (form.milestones || []).map(item => item.id === id ? { ...item, ...change } : item) });
  }
  function patchLink(id, change) {
    editor.patch({ links: (form.links || []).map(item => item.id === id ? { ...item, ...change } : item) });
  }

  return <div className="ops-page">
    <div className="ops-page-intro"><p>Move client work from an agreed scope to a clear handover.</p>
      <button type="button" disabled={busy} onClick={openNew}><Plus size={17} aria-hidden="true" />New project</button>
    </div>
    <StatStrip items={[
      { label: 'In delivery', value: projects.filter(activeProject).length },
      { label: 'Waiting on a decision', value: projects.filter(project => project.status === 'Waiting' || project.status === 'Review').length },
      { label: 'Past target date', value: projects.filter(project => pastDue(project.dueDate, project.status === 'Complete')).length },
      { label: 'Completed', value: projects.filter(project => project.status === 'Complete').length },
    ]} />
    {editor.error && !form && <p role="alert">{editor.error}</p>}
    <div className={'ops-layout' + (form ? ' is-editing' : '')}>
      <section className="ops-browser" aria-label="Project portfolio">
        <div className="ops-toolbar">
          <SearchField label="Search projects" value={query} onChange={setQuery} placeholder="Project, client or next step" />
          <SelectField label="Project status" value={filter} onChange={setFilter}>
            {['Current', 'All', ...PROJECT_STATUSES].map(status => <option key={status}>{status}</option>)}
          </SelectField>
        </div>
        {!matches.length ? <EmptyState icon={FolderKanban} title={projects.length ? 'No projects in this view' : 'Give every project a clear plan'}
          action={projects.length ? () => { setFilter('All'); setQuery(''); } : openNew}
          label={projects.length ? 'Show all projects' : 'Create a project'}>
          {projects.length ? 'Try a different status or search.' : 'Track the scope, next action, milestones, working links and tasks. A won opportunity can also start a linked project.'}
        </EmptyState> : <div className="ops-project-grid">
          {matches.map(project => {
            const client = clients.find(item => item.id === project.clientId);
            const late = pastDue(project.dueDate, project.status === 'Complete');
            return <button type="button" key={project.id} className={'ops-card ops-project-card' + (form?.id === project.id ? ' is-selected' : '')}
              onClick={() => editor.open(project)} aria-pressed={form?.id === project.id} disabled={busy}>
              <div className="ops-card-top"><StatusPill status={project.status} />{project.priority === 'High' && <span className="ops-priority"><Flag size={13} aria-hidden="true" />High priority</span>}</div>
              <strong>{project.title}</strong><span className="ops-card-subtitle">{client ? clientName(client) : 'Internal / unassigned client'}</span>
              <p className="ops-project-next">{project.next || 'Add the next delivery step.'}</p>
              <ProjectProgress project={project} />
              <div className="ops-card-foot"><span className={late ? 'ops-overdue' : ''}><CalendarDays size={14} aria-hidden="true" />
                {project.dueDate ? (late ? 'Past target · ' : 'Target · ') + dateLabel(project.dueDate) : 'No target date'}</span>
                <ChevronRight size={17} aria-hidden="true" /></div>
            </button>;
          })}
        </div>}
      </section>
      {form && <section className="desk-card ops-editor" aria-label="Project workspace">
        <form onSubmit={editor.submit} autoComplete="off">
          <EditorHeading title={form.title || 'New project'} kind="Project workspace" editor={editor} busy={busy} />
          {editor.error && <p role="alert">{editor.error}</p>}
          <InputField label="Project name" value={form.title} onChange={title => editor.patch({ title })} required maxLength={180} placeholder="What are you delivering?" />
          <div className="desk-grid ops-form-grid">
            <SelectField label="Client" value={form.clientId} onChange={clientId => editor.patch({ clientId })}>
              <option value="">Internal / no client yet</option>
              {clients.map(client => <option key={client.id} value={client.id}>{clientName(client)}</option>)}
            </SelectField>
            <SelectField label="Originating opportunity" value={form.dealId} onChange={dealId => {
              const deal = data.deals.find(item => item.id === dealId);
              editor.patch({ dealId, ...(deal?.clientId ? { clientId: deal.clientId } : {}) });
            }}>
              <option value="">No linked opportunity</option>
              {data.deals.map(deal => <option key={deal.id} value={deal.id}>{dealName(deal)} · {deal.stage}</option>)}
            </SelectField>
            <SelectField label="Status" value={form.status} onChange={status => editor.patch({ status })}>
              {PROJECT_STATUSES.map(status => <option key={status}>{status}</option>)}
            </SelectField>
            <SelectField label="Priority" value={form.priority} onChange={priority => editor.patch({ priority })}>
              {PRIORITIES.map(priority => <option key={priority}>{priority}</option>)}
            </SelectField>
            <InputField label="Start date" type="date" value={form.startDate} onChange={startDate => editor.patch({ startDate })} />
            <InputField label="Target date" type="date" value={form.dueDate} onChange={dueDate => editor.patch({ dueDate })} min={form.startDate || undefined} />
          </div>
          <InputField label="Next delivery step" value={form.next} onChange={next => editor.patch({ next })} maxLength={1000}
            placeholder="The next concrete action or decision." />
          <InputField label="Scope and intended outcome" type="textarea" value={form.brief} onChange={brief => editor.patch({ brief })} maxLength={20000} />
          <section className="ops-form-section">
            <div className="ops-section-heading"><h3>Milestones</h3>
              <button type="button" className="secondary ops-small-button" onClick={() => editor.patch({ milestones: [...(form.milestones || []), { id: uuid(), title: '', due: '', done: false }] })}>
                <Plus size={14} aria-hidden="true" />Add milestone</button></div>
            <p className="ops-form-help">Your private delivery plan. Prepare client-facing updates through the linked opportunity.</p>
            {!(form.milestones || []).length && <p className="ops-inline-empty">Break the work into clear review or delivery points.</p>}
            {(form.milestones || []).map((item, index) => <div className="ops-milestone-editor" key={item.id}>
              <label className="check ops-milestone-check"><input type="checkbox" checked={!!item.done}
                onChange={event => patchMilestone(item.id, { done: event.target.checked })} aria-label={'Milestone ' + (index + 1) + ' complete'} />
                <span className="ops-sr">Complete</span></label>
              <InputField label={'Milestone ' + (index + 1)} value={item.title} onChange={title => patchMilestone(item.id, { title })} required maxLength={180} />
              <InputField label="Target date" type="date" value={item.due} onChange={due => patchMilestone(item.id, { due })} />
              <button type="button" className="secondary ops-icon-button" aria-label={'Remove milestone ' + (index + 1)}
                onClick={() => editor.patch({ milestones: form.milestones.filter(row => row.id !== item.id) })}><Trash2 size={16} aria-hidden="true" /></button>
            </div>)}
            {!!(form.milestones || []).length && <ProjectProgress project={form} />}
          </section>
          <section className="ops-form-section">
            <div className="ops-section-heading"><h3>Working links</h3>
              <button type="button" className="secondary ops-small-button" onClick={() => editor.patch({ links: [...(form.links || []), { id: uuid(), label: '', url: '' }] })}>
                <Plus size={14} aria-hidden="true" />Add link</button></div>
            {!(form.links || []).length && <p className="ops-inline-empty">Keep the repository, preview, design and handover documents close to the work.</p>}
            {(form.links || []).map((item, index) => <div className="ops-link-editor" key={item.id}>
              <InputField label={'Link ' + (index + 1) + ' name'} value={item.label} onChange={label => patchLink(item.id, { label })} required maxLength={150} />
              <InputField label="HTTPS address" type="url" value={item.url} onChange={url => patchLink(item.id, { url })} required maxLength={2000} placeholder="https://" />
              <div className="ops-link-actions">
                {safeLink(item.url) && <a href={safeLink(item.url)} target="_blank" rel="noreferrer" className="ops-link-open" aria-label={'Open ' + (item.label || 'link ' + (index + 1))}><ExternalLink size={16} aria-hidden="true" /></a>}
                <button type="button" className="secondary ops-icon-button" aria-label={'Remove link ' + (index + 1)}
                  onClick={() => editor.patch({ links: form.links.filter(row => row.id !== item.id) })}><Trash2 size={16} aria-hidden="true" /></button>
              </div>
            </div>)}
          </section>
          <InputField label="Delivery notes and decisions" type="textarea" value={form.notes} onChange={notes => editor.patch({ notes })} maxLength={30000} />
          <EditorActions editor={editor} busy={busy} label="Save project" existing={existing} />
        </form>
        {existing && <>
          <div className="ops-context-actions">
            <button type="button" className="secondary" disabled={busy || editor.dirty}
              onClick={() => onNavigate('tasks', { create: true, projectId: form.id, clientId: form.clientId || '', dealId: form.dealId || '' })}>
              <Plus size={16} aria-hidden="true" />Add project task</button>
            {form.clientId && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onNavigate('clients', form.clientId)}>
              <Users size={15} aria-hidden="true" />Client profile</button>}
            {sourceDeal && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onOpenDeal(sourceDeal.id, 'Quote & invoice')}>
              <ArrowUpRight size={15} aria-hidden="true" />Quote & invoices</button>}
            {sourceDeal && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onOpenDeal(sourceDeal.id, 'Delivery')}>
              <ExternalLink size={15} aria-hidden="true" />Prepare client update</button>}
          </div>
          {editor.dirty && <p className="ops-form-help">Save or close your changes before opening linked work.</p>}
          <RelatedList title="Project tasks" count={projectTasks.length} empty="Add the next delivery action, then track it in Tasks and Agenda.">
            {projectTasks.map(task => <button type="button" className="ops-related-row" key={task.id} disabled={busy || editor.dirty}
              onClick={() => onNavigate('tasks', task.id)}>
              {task.status === 'Done' ? <CheckCircle2 size={17} aria-hidden="true" /> : <Circle size={17} aria-hidden="true" />}
              <span><strong>{task.title}</strong><small className={pastDue(task.due, task.status === 'Done') ? 'ops-overdue' : ''}>{task.due ? dateLabel(task.due) : 'No due date'}</small></span>
              <StatusPill status={task.status} /><ChevronRight size={16} aria-hidden="true" />
            </button>)}
          </RelatedList>
        </>}
      </section>}
    </div>
  </div>;
}

function TaskContext({ task, data }) {
  const project = data.projects.find(item => item.id === task.projectId);
  const client = data.clients.find(item => item.id === task.clientId);
  const deal = data.deals.find(item => item.id === task.dealId);
  const labels = [project?.title, client && clientName(client), !project && deal && dealName(deal)].filter(Boolean);
  return <span className="ops-task-context">{labels.length ? labels.join(' · ') : 'General business task'}</span>;
}

export function TasksPage({
  data, onCommit, busy, onOpenDeal, onNavigate, focusId, onFocusHandled, onDirty,
}) {
  const tasks = data.workTasks || emptyCollection;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Open');
  const [priority, setPriority] = useState('All');
  const [quickTitle, setQuickTitle] = useState('');
  const [quickDue, setQuickDue] = useState('');
  const [actionError, setActionError] = useState('');
  const editor = useRecordEditor({
    records: tasks, factory: newTask, save: saveTask, collection: 'workTasks',
    kind: 'Task', onCommit, busy, onDirty, focusId, onFocusHandled,
    extraDirty: !!quickTitle || !!quickDue,
    resetExtra: () => { setQuickTitle(''); setQuickDue(''); },
  });
  const form = editor.form;
  const existing = form && tasks.some(task => task.id === form.id);
  const day = today();
  const endWeek = plusDays(day, 6);
  const visible = useMemo(() => tasks.filter(task => {
    const inView = filter === 'All' || (filter === 'Open' && taskOpen(task)) || (filter === 'Done' && !taskOpen(task)) ||
      (filter === 'Today' && taskOpen(task) && task.due === day) ||
      (filter === 'Overdue' && taskOpen(task) && task.due && task.due < day) ||
      (filter === 'This week' && taskOpen(task) && task.due && task.due >= day && task.due <= endWeek);
    const context = [data.projects.find(project => project.id === task.projectId)?.title,
      clientName(data.clients.find(client => client.id === task.clientId))].join(' ');
    return inView && (priority === 'All' || task.priority === priority) &&
      searchText([task.title, task.notes, context].join(' ')).includes(searchText(query));
  }).sort((a, b) => Number(!taskOpen(a)) - Number(!taskOpen(b)) ||
    Number(pastDue(b.due, !taskOpen(b))) - Number(pastDue(a.due, !taskOpen(a))) ||
    (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1) ||
    (a.due || '9999').localeCompare(b.due || '9999') || a.title.localeCompare(b.title)), [tasks, data.projects, data.clients, query, priority, filter, day, endWeek]);

  async function quickAdd(event) {
    event.preventDefault();
    if (busy || !quickTitle.trim()) return;
    setActionError('');
    const record = newTask({ title: quickTitle, due: quickDue });
    let validationError;
    try {
      const ok = await onCommit(current => {
        try { return saveTask(current, record); }
        catch (problem) { validationError = problem; throw problem; }
      }, 'Task added on this device.');
      if (ok) { setQuickTitle(''); setQuickDue(''); setFilter('Open'); }
      else setActionError(validationError?.message || 'Your task could not be saved. The text is still here.');
    } catch (problem) { setActionError(problem.message); }
  }

  async function toggle(task) {
    if (busy || editor.dirty) return;
    setActionError('');
    let saved, validationError;
    try {
      const ok = await onCommit(current => {
        try {
          const next = setTaskStatus(current, task.id, task.status === 'Done' ? 'To do' : 'Done');
          saved = next.workTasks.find(item => item.id === task.id);
          return next;
        } catch (problem) { validationError = problem; throw problem; }
      }, task.status === 'Done' ? 'Task reopened.' : 'Task completed.');
      if (ok && form?.id === task.id && saved) editor.accept(saved);
      else if (!ok) setActionError(validationError?.message || 'The task could not be updated.');
    } catch (problem) { setActionError(problem.message); }
  }

  return <div className="ops-page">
    <div className="ops-page-intro"><p>A clear next action for every piece of work.</p>
      <button type="button" disabled={busy} onClick={() => editor.open(newTask())}><Plus size={17} aria-hidden="true" />New task</button>
    </div>
    <StatStrip items={[
      { label: 'Open actions', value: tasks.filter(taskOpen).length },
      { label: 'Due today', value: tasks.filter(task => taskOpen(task) && task.due === day).length },
      { label: 'Overdue', value: tasks.filter(task => taskOpen(task) && pastDue(task.due)).length },
      { label: 'Waiting', value: tasks.filter(task => task.status === 'Waiting').length },
    ]} />
    {actionError && <p role="alert">{actionError}</p>}
    {editor.error && !form && <p role="alert">{editor.error}</p>}
    {!form && <form className="ops-quick-add" onSubmit={quickAdd} autoComplete="off">
      <InputField label="Capture a task" value={quickTitle} onChange={setQuickTitle} required maxLength={180} placeholder="What needs to happen next?" />
      <InputField label="Due date" type="date" value={quickDue} onChange={setQuickDue} />
      <button type="submit" disabled={busy || !quickTitle.trim()}><Plus size={16} aria-hidden="true" />Add task</button>
    </form>}
    <div className="ops-filter-row" aria-label="Task views">
      {['Open', 'Today', 'Overdue', 'This week', 'Done', 'All'].map(view => <button type="button" className="ops-filter" key={view}
        aria-pressed={filter === view} onClick={() => setFilter(view)}>{view}</button>)}
    </div>
    <div className={'ops-layout ops-task-layout' + (form ? ' is-editing' : '')}>
      <section className="ops-browser" aria-label="Task list">
        <div className="ops-toolbar">
          <SearchField label="Search tasks" value={query} onChange={setQuery} placeholder="Task, project or client" />
          <SelectField label="Priority" value={priority} onChange={setPriority}>
            <option value="All">All priorities</option>{PRIORITIES.map(item => <option key={item}>{item}</option>)}
          </SelectField>
        </div>
        {!visible.length ? <EmptyState icon={ListChecks} title={tasks.length ? 'Nothing in this view' : 'Turn plans into actions'}
          action={tasks.length ? () => { setFilter('All'); setPriority('All'); setQuery(''); } : () => editor.open(newTask())}
          label={tasks.length ? 'Show all tasks' : 'Create a task'}>
          {tasks.length ? 'Try a different view or add the next action.' : 'Add a general business task or link an action to a client, opportunity or project.'}
        </EmptyState> : <div className="ops-task-list">
          {visible.map(task => <article key={task.id} className={'ops-task-row' + (task.status === 'Done' ? ' is-done' : '') + (form?.id === task.id ? ' is-selected' : '')}>
            <button type="button" className="ops-task-check" disabled={busy || editor.dirty}
              onClick={() => toggle(task)} aria-label={(task.status === 'Done' ? 'Reopen ' : 'Complete ') + task.title}>
              {task.status === 'Done' ? <CheckCircle2 size={22} aria-hidden="true" /> : <Circle size={22} aria-hidden="true" />}
            </button>
            <button type="button" className="ops-task-open" disabled={busy} onClick={() => editor.open(task)}>
              <strong>{task.title}</strong><TaskContext task={task} data={data} />
              <span className="ops-task-meta">
                <span className={pastDue(task.due, task.status === 'Done') ? 'ops-overdue' : ''}><CalendarDays size={13} aria-hidden="true" />
                  {task.due ? dateLabel(task.due) : 'No due date'}</span>
                {task.priority === 'High' && <span className="ops-priority"><Flag size={12} aria-hidden="true" />High</span>}
                {['In progress', 'Waiting'].includes(task.status) && <span>{task.status}</span>}
              </span>
            </button>
            <ChevronRight size={16} className="ops-task-arrow" aria-hidden="true" />
          </article>)}
        </div>}
      </section>
      {form && <section className="desk-card ops-editor" aria-label="Task details">
        <form onSubmit={editor.submit} autoComplete="off">
          <EditorHeading title={form.title || 'New task'} kind="Task details" editor={editor} busy={busy} />
          {editor.error && <p role="alert">{editor.error}</p>}
          <InputField label="Task title" value={form.title} onChange={title => editor.patch({ title })} required maxLength={180} placeholder="Use a clear action." />
          <div className="desk-grid ops-form-grid">
            <SelectField label="Status" value={form.status} onChange={status => editor.patch({ status })}>
              {TASK_STATUSES.map(status => <option key={status}>{status}</option>)}
            </SelectField>
            <SelectField label="Priority" value={form.priority} onChange={priority => editor.patch({ priority })}>
              {PRIORITIES.map(item => <option key={item}>{item}</option>)}
            </SelectField>
            <InputField label="Due date" type="date" value={form.due} onChange={due => editor.patch({ due })} />
            <SelectField label="Project" value={form.projectId} onChange={projectId => {
              const project = data.projects.find(item => item.id === projectId);
              editor.patch({ projectId, ...(project ? { clientId: project.clientId || '', dealId: project.dealId || '' } : {}) });
            }}>
              <option value="">General / no project</option>
              {data.projects.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
            </SelectField>
            <SelectField label="Client" value={form.clientId} onChange={clientId => editor.patch({ clientId })} disabled={!!form.projectId}>
              <option value="">No client</option>{data.clients.map(client => <option key={client.id} value={client.id}>{clientName(client)}</option>)}
            </SelectField>
            <SelectField label="Opportunity" value={form.dealId} onChange={dealId => {
              const deal = data.deals.find(item => item.id === dealId);
              editor.patch({ dealId, ...(deal?.clientId ? { clientId: deal.clientId } : {}) });
            }} disabled={!!form.projectId}>
              <option value="">No opportunity</option>{data.deals.map(deal => <option key={deal.id} value={deal.id}>{dealName(deal)}</option>)}
            </SelectField>
          </div>
          {form.projectId && <p className="ops-form-help">The client and opportunity follow the linked project.</p>}
          <InputField label="Details, context or completion notes" type="textarea" value={form.notes} onChange={notes => editor.patch({ notes })} maxLength={20000} />
          {form.status === 'Done' && form.completedAt && <p className="ops-completion"><CheckCircle2 size={16} aria-hidden="true" />Completed {shortUpdated(form.completedAt)}</p>}
          <EditorActions editor={editor} busy={busy} label="Save task" existing={existing} />
        </form>
        {existing && (form.projectId || form.clientId || form.dealId) && <div className="ops-context-actions">
          {form.projectId && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onNavigate('projects', form.projectId)}><FolderKanban size={15} aria-hidden="true" />Open project</button>}
          {form.clientId && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onNavigate('clients', form.clientId)}><Users size={15} aria-hidden="true" />Client profile</button>}
          {form.dealId && <button type="button" className="secondary" disabled={busy || editor.dirty} onClick={() => onOpenDeal(form.dealId)}><ArrowUpRight size={15} aria-hidden="true" />Opportunity</button>}
        </div>}
      </section>}
    </div>
  </div>;
}

const agendaIcons = { Consultation: CalendarCheck2, 'Follow-up': Mail, Task: ListChecks, Project: FolderKanban, Milestone: Flag, Invoice: Building2 };
const clockLabel = value => {
  if (!/^\d\d:\d\d$/.test(value || '')) return '';
  const [hour, minute] = value.split(':').map(Number);
  return (hour % 12 || 12) + ':' + String(minute).padStart(2, '0') + (hour < 12 ? ' am' : ' pm');
};

export function AgendaPage({ data, busy, onOpenDeal, onNavigate, onDirty }) {
  const [horizon, setHorizon] = useState('30');
  const [filter, setFilter] = useState('All');
  const [selectedDay, setSelectedDay] = useState('');
  const [consultationDeal, setConsultationDeal] = useState('');
  const [error, setError] = useState('');
  const day = today();
  useEffect(() => { onDirty?.(false); }, [onDirty]);
  const rows = useMemo(() => agendaItems(data, day, Number(horizon)), [data, day, horizon]);
  const filtered = rows.filter(item => (filter === 'All' || item.type === filter) && (!selectedDay || item.date === selectedDay));
  const groups = [];
  for (const row of filtered) {
    let group = groups[groups.length - 1];
    if (!group || group.date !== row.date) { group = { date: row.date, items: [] }; groups.push(group); }
    group.items.push(row);
  }
  const days = Array.from({ length: 7 }, (_, index) => plusDays(day, index));
  const pendingDeals = data.deals.filter(deal => !['Lost', 'Delivered'].includes(deal.stage));
  const consultations = rows.filter(row => row.type === 'Consultation' && row.date >= day);

  function openItem(item) {
    if (item.target.section === 'pipeline') onOpenDeal(item.target.id, item.target.tab || 'Details');
    else onNavigate(item.target.section, item.target.id);
  }

  function exportEvent(item) {
    setError('');
    try {
      const deal = data.deals.find(record => record.id === item.target.id);
      if (!deal?.appointment) throw Error('Open the opportunity and save a confirmed time first.');
      const blob = new Blob([calendar(deal)], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'Deneo-review.ics'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch (problem) { setError(problem.message || 'The calendar event could not be prepared.'); }
  }

  return <div className="ops-page">
    <div className="ops-page-intro"><p>Consultations, follow-ups and delivery dates in one Brisbane-time agenda.</p>
      <button type="button" disabled={busy} onClick={() => onNavigate('tasks', 'new')}><Plus size={17} aria-hidden="true" />Add an action</button>
    </div>
    <StatStrip items={[
      { label: 'Due today', value: rows.filter(item => item.date === day).length },
      { label: 'Overdue actions', value: rows.filter(item => item.overdue).length },
      { label: 'Confirmed reviews', value: consultations.length, detail: 'In the selected horizon' },
    ]} />
    <div className="ops-week-strip" aria-label="Choose a day">
      {days.map((date, index) => {
        const parsed = new Date(date + 'T12:00:00Z');
        const weekday = new Intl.DateTimeFormat('en-AU', { weekday: 'short', timeZone: 'UTC' }).format(parsed);
        const count = rows.filter(item => item.date === date).length;
        return <button type="button" key={date} className={'ops-day-button' + (date === day ? ' is-today' : '')}
          aria-pressed={selectedDay === date} onClick={() => setSelectedDay(current => current === date ? '' : date)}>
          <span>{index === 0 ? 'Today' : weekday}</span><strong>{Number(date.slice(8))}</strong><small>{count} {count === 1 ? 'item' : 'items'}</small>
        </button>;
      })}
    </div>
    <div className="ops-agenda-layout">
      <section className="ops-agenda-main" aria-label="Business agenda">
        <div className="ops-toolbar ops-agenda-toolbar">
          <SelectField label="Look ahead" value={horizon} onChange={value => { setHorizon(value); setSelectedDay(''); }}>
            <option value="7">Next 7 days</option><option value="30">Next 30 days</option><option value="90">Next 90 days</option>
          </SelectField>
          <SelectField label="Type of work" value={filter} onChange={setFilter}>
            {['All', 'Consultation', 'Follow-up', 'Task', 'Project', 'Milestone', 'Invoice'].map(type => <option key={type}>{type}</option>)}
          </SelectField>
          {selectedDay && <button type="button" className="secondary" onClick={() => setSelectedDay('')}><ArrowLeft size={15} aria-hidden="true" />All dates</button>}
        </div>
        {error && <p role="alert">{error}</p>}
        {!filtered.length ? <EmptyState icon={CalendarDays} title={selectedDay ? 'No items on ' + dateLabel(selectedDay) : 'A clear agenda'}
          action={() => onNavigate('tasks', 'new')} label="Add a task">
          {rows.length ? 'Try another date or type of work.' : 'Add task due dates, project milestones or a personally confirmed consultation to bring the next steps into view.'}
        </EmptyState> : <div className="ops-agenda-groups">
          {groups.map(group => <section className="ops-agenda-group" key={group.date}>
            <header><h3>{group.date === day ? 'Today' : group.date === plusDays(day, 1) ? 'Tomorrow' : dateLabel(group.date)}</h3>
              <span>{group.date === day || group.date === plusDays(day, 1) ? dateLabel(group.date) : group.items.length + ' ' + (group.items.length === 1 ? 'item' : 'items')}</span>
              {group.date < day && <span className="ops-pill ops-pill--attention">Overdue</span>}
            </header>
            <div>{group.items.map(item => {
              const Icon = agendaIcons[item.type] || Clock3;
              return <article className={'ops-agenda-item' + (item.overdue ? ' is-overdue' : '')} key={item.id}>
                <span className={'ops-agenda-symbol ops-agenda-symbol--' + item.type.toLowerCase().replace('-', '')}><Icon size={17} aria-hidden="true" /></span>
                <button type="button" className="ops-agenda-open" disabled={busy} onClick={() => openItem(item)}>
                  <span className="ops-agenda-type">{item.type}{item.time ? ' · ' + clockLabel(item.time) : ''}</span>
                  <strong>{item.title}</strong>{item.detail && <small>{item.detail}</small>}
                </button>
                {Number.isFinite(item.amountCents) && <strong className="ops-agenda-amount">{moneyCents(item.amountCents)}</strong>}
                {item.type === 'Consultation' && <button type="button" className="secondary ops-icon-button" disabled={busy} onClick={() => exportEvent(item)}
                  aria-label={'Download calendar event for ' + item.title}><Download size={16} aria-hidden="true" /></button>}
                <button type="button" className="ops-icon-button ops-open-arrow" disabled={busy} onClick={() => openItem(item)} aria-label={'Open ' + item.title}>
                  <ChevronRight size={16} aria-hidden="true" /></button>
              </article>;
            })}</div>
          </section>)}
        </div>}
      </section>
      <aside className="desk-card ops-agenda-aside">
        <span className="ops-empty-icon"><CalendarCheck2 size={23} aria-hidden="true" /></span>
        <h2>Arrange a review</h2>
        <p>Agree a time personally, then record it against the opportunity. Reviews are 15 minutes and use Brisbane time.</p>
        <SelectField label="Opportunity" value={consultationDeal} onChange={setConsultationDeal}>
          <option value="">Choose an opportunity</option>
          {pendingDeals.map(deal => <option key={deal.id} value={deal.id}>{dealName(deal)}</option>)}
        </SelectField>
        <button type="button" disabled={busy || !consultationDeal} onClick={() => onOpenDeal(consultationDeal, 'Follow-up')}>
          Set confirmed time <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {!pendingDeals.length && <button type="button" className="secondary" disabled={busy} onClick={() => onNavigate('pipeline', 'new')}>Create an opportunity</button>}
        <p className="ops-form-help">A requested time is not a booking. Calendar downloads do not invite or email anyone.</p>
        <div className="ops-agenda-note"><Clock3 size={16} aria-hidden="true" /><span>Due dates show work to action. They do not reserve time in your calendar.</span></div>
      </aside>
    </div>
  </div>;
}
