import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckSquare, ChevronRight, Cloud, Command, ExternalLink, FileText, FolderKanban, Inbox as InboxIcon, LayoutDashboard, List, Lock, Menu, Plus, Search, Settings2, ShieldCheck, Users, Wallet, X } from 'lucide-react';
import Quotes from './Quotes.jsx';
import { download, persist, vaultKey } from './vault';
import { channels, stages, today, newDeal, saveDeal, research, normal, validSource } from './pipeline';
import { Outreach, Delivery, Field, Choice, ImportPanel } from './Tools';
import { backup } from './cloud';
import { dashboard, dateLabel, invoiceRows, moneyCents, normaliseWorkspace, quoteRows, setTaskStatus, startProject, withActivity } from './operations.js';
import Dashboard from './Dashboard.jsx';
import CommandPalette from './CommandPalette.jsx';
import { ClientsPage, ProjectsPage, TasksPage, AgendaPage } from './Operations.jsx';
import Finance from './Finance.jsx';
import Inbox from './Inbox';

const sections = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, description: 'The work, decisions and money that need your attention.' },
  { id: 'inbox', label: 'Enquiries', icon: InboxIcon, description: 'Review website requests and bring the right work into your pipeline.' },
  { id: 'pipeline', label: 'Pipeline', icon: FolderKanban, description: 'Move each opportunity from first conversation to agreed work.' },
  { id: 'clients', label: 'Clients', icon: Users, description: 'Keep relationships, contacts and their connected work together.' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, description: 'Plan delivery, track milestones and make the next action clear.' },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, description: 'A practical list of what to do, when it is due and where it belongs.' },
  { id: 'agenda', label: 'Agenda', icon: CalendarDays, description: 'Confirmed consultations, follow-ups, milestones and payment dates.' },
  { id: 'finance', label: 'Finance', icon: Wallet, description: 'Quotes, invoices, recorded receipts and business expenses.' },
  { id: 'tools', label: 'Tools & backup', icon: Settings2, description: 'Research, connected services and a second copy of your encrypted records.' },
];
const dealLabel = deal => deal.organisation || deal.name || 'New opportunity';
const isDue = (deal, day) => deal.due && deal.due <= day && !['Lost', 'Delivered'].includes(deal.stage);
const brand = <img width="137" height="23" alt="Deneo.AI" src="/deneo-wordmark.webp" />;

function Record({ deal: d, update, tab, setTab, data, supplier, onNavigate, onStartProject, dirty, busy }) {
  const note = d._activityNote || '';
  const tabs = ['Details', 'Follow-up', 'Quote & invoice', 'Delivery'];
  const project = data.projects.find(item => item.dealId === d.id);
  const unsafeLedger = (d.invoices != null && !Array.isArray(d.invoices)) || (Array.isArray(d.invoices) && d.invoices.some(invoice => !invoice || !Array.isArray(invoice.payments) || !Array.isArray(invoice.lines) || invoice.lines.some(line => !line || typeof line !== 'object'))) || invoiceRows({ ...data, deals: [d] }).some(row => row.status === 'Needs review') || (d.quote && d.quote.status !== 'draft' && quoteRows({ ...data, deals: [d] }).some(row => row.status === 'Needs review'));
  const unsafeQuote = d.quote && (!Array.isArray(d.quote.lines) || d.quote.lines.some(line => !line || typeof line !== 'object'));
  const field = (key, title, type = 'text', extras = {}) => <Field label={title} value={d[key]} onChange={value => update({ [key]: value })} type={type} {...extras} />;
  return <>
    {(project || ['Won', 'Delivered'].includes(d.stage)) && <section className="cc-project-link">
      <FolderKanban size={23} /><div><strong>{project ? project.title : 'Turn agreed work into a delivery plan'}</strong><p>{project ? project.status + ' · Manage private milestones, dates and tasks in Projects.' : 'Create a linked client and project from this opportunity. The original quote and invoice history stays here.'}</p></div>
      <button className="secondary" disabled={dirty || busy} onClick={() => project ? onNavigate('projects', project.id) : onStartProject(d.id)}>{project ? 'Open project' : 'Start project'}<ArrowRight size={16} /></button>
      {dirty && <small>Save this opportunity first.</small>}
    </section>}
    <div className="desk-tabs" aria-label="Opportunity sections">{tabs.map(item => <button key={item} aria-pressed={tab === item} onClick={() => setTab(item)}>{item === 'Delivery' ? 'Client update' : item}</button>)}</div>
    {tab === 'Details' && <>
      <div className="desk-grid">
        <section className="desk-card"><span className="cc-kicker">People & context</span><h2>Contact</h2>
          {field('organisation', 'Organisation')}{field('name', 'Contact person')}
          <Field label="Email" type="email" value={d.email} onChange={email => update({ email, emailOptIn: false, proof: '', purpose: '', consentDate: '', consentFor: '' })} />
          {field('phone', 'Phone', 'tel')}{field('url', 'Business website or evidence URL', 'url')}
          <Choice label="Source" options={channels} value={d.source} onChange={source => update({ source })} />
          <label>Linked client<select value={d.clientId || ''} onChange={event => update({ clientId: event.target.value })} disabled={!!project}><option value="">No client linked yet</option>{data.clients.map(client => <option key={client.id} value={client.id}>{client.company || client.name}</option>)}</select></label>
          {project && <p className="muted">This opportunity and its delivery project share the linked client.</p>}
        </section>
        <section className="desk-card"><span className="cc-kicker">Keep it moving</span><h2>Next step</h2>
          <Choice label="Pipeline stage" options={stages} value={d.stage} onChange={stage => update({ stage })} />
          {field('next', 'Action')}{field('due', 'Due date', 'date')}{field('brief', 'Project brief', 'textarea')}
          {field('monthly', 'Agreed monthly support (AUD)', 'number', { min: 0, step: 0.01 })}
          <label className="check"><input type="checkbox" checked={!!d.held} onChange={event => update({ held: event.target.checked })} />Qualified call held</label>
        </section>
      </div>
      <section className="desk-card"><span className="cc-kicker">Working record</span><h2>Conversation & decisions</h2>
        <Field label="Conversation or decision" type="textarea" value={note} onChange={value => update({ _activityNote: value })} maxLength={10000} />
        <div className="row-actions"><button className="secondary" disabled={!note.trim()} onClick={() => { update({ events: [...(d.events || []), { date: today(), text: note.trim() }], _activityNote: '' }); }}>Add entry</button><span className="muted">Entries are saved with this opportunity.</span></div>
        {(d.events || []).slice().reverse().map((event, index) => <p className="desk-event" key={index}><time>{dateLabel(event.date)}</time><span>{event.text}</span></p>)}
      </section>
    </>}
    {tab === 'Follow-up' && <Outreach {...{ d, data, update, field }} />}
    {tab === 'Quote & invoice' && (unsafeLedger || unsafeQuote ? <section className="desk-card"><h2>Financial record needs review</h2><p>This saved document contains incomplete or invalid financial entries. It has been kept unchanged and is excluded from trusted totals. Review the original record before issuing a document or recording another payment.</p><p className="muted">You can download an encrypted copy from Tools & backup before making any repairs.</p><button className="secondary" onClick={() => onNavigate('tools')}>Open backup tools</button></section> : <Quotes deal={d} update={update} supplier={supplier} />)}
    {tab === 'Delivery' && <><div className="cc-notice"><ShieldCheck size={18} /><p>Choose what to include in a client update here. Your private project notes, tasks and new milestones stay inside the command centre.</p></div><Delivery {...{ d, field, update }} /></>}
  </>;
}

function Pipeline({ data, filter, setFilter, onOpenDeal, onNavigate, day }) {
  const [query, setQuery] = useState('');
  const [source, setSource] = useState('All');
  const [view, setView] = useState('board');
  const quotes = new Map(quoteRows(data, day).map(row => [row.dealId, row]));
  const list = data.deals.filter(deal => (filter === 'All' || deal.stage === filter || (filter === 'Due' && isDue(deal, day))) &&
    (source === 'All' || deal.source === source) && normal([deal.name, deal.email, deal.organisation, deal.brief, deal.next].join(' ')).includes(normal(query)))
    .sort((a, b) => Number(!!isDue(b, day)) - Number(!!isDue(a, day)) || (a.due || 'z').localeCompare(b.due || 'z'));
  const selectedStages = stages.filter(stage => filter === 'All' || filter === 'Due' || filter === stage);
  const total = { qualified: data.deals.filter(deal => deal.held).length, won: data.deals.filter(deal => ['Won', 'Delivered'].includes(deal.stage)).length };
  const invoices = invoiceRows(data, day).filter(row => row.status !== 'Needs review');
  const quoteValue = deal => {
    const quote = quotes.get(deal.id);
    return quote?.totalCents != null ? moneyCents(quote.totalCents) : 'Scope to quote';
  };
  function card(deal) {
    return <button className="cc-deal-card" key={deal.id} onClick={() => onOpenDeal(deal.id)}>
      <span className="cc-deal-meta">{deal.source}<ArrowUpRight size={14} /></span>
      <strong>{dealLabel(deal)}</strong><small>{deal.name && deal.name !== dealLabel(deal) ? deal.name : deal.stage === 'Research' ? 'Private research · on hold' : 'Opportunity'}</small>
      <p>{deal.next || 'Set the next action'}</p>
      <span className="cc-deal-foot"><span className={isDue(deal, day) ? 'cc-due' : ''}><CalendarDays size={13} />{dateLabel(deal.due)}</span><span>{quoteValue(deal)}</span></span>
    </button>;
  }
  return <div className="cc-pipeline">
    <div className="cc-pipeline-summary"><span><strong>{data.deals.length}</strong> opportunities</span><span><strong>{total.qualified}</strong> qualified calls</span><span><strong>{total.won}</strong> won or delivered</span><span><strong>{data.stops.length}</strong> suppressed contacts</span></div>
    <div className="cc-filter-bar">
      <label className="desk-search"><Search size={17} /><input type="search" aria-label="Search opportunities" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search opportunities…" /></label>
      <select aria-label="Filter opportunities by stage" value={filter} onChange={event => setFilter(event.target.value)}>{['All', 'Due', ...stages].map(stage => <option key={stage}>{stage}</option>)}</select>
      <select aria-label="Filter opportunities by source" value={source} onChange={event => setSource(event.target.value)}><option value="All">All sources</option>{channels.map(item => <option key={item}>{item}</option>)}</select>
      <div className="cc-segmented" aria-label="Pipeline view"><button aria-pressed={view === 'board'} onClick={() => setView('board')}><FolderKanban size={16} />Board</button><button aria-pressed={view === 'list'} onClick={() => setView('list')}><List size={16} />List</button></div>
    </div>
    {!list.length ? <section className="desk-card cc-empty"><span className="cc-empty-icon"><FolderKanban size={23} /></span><h2>{data.deals.length ? 'No matching opportunities' : 'Your next client starts here'}</h2><p>{data.deals.length ? 'Change the stage, source or search to see more records.' : 'Add an enquiry, enter a referral or bring in prospect research for private review.'}</p><div className="row-actions"><button onClick={() => onOpenDeal('new')}><Plus size={16} />New opportunity</button><button className="secondary" onClick={() => onNavigate('inbox')}>Website enquiries</button></div></section> : view === 'board' ?
      <div className="cc-board" aria-label="Opportunity board">{selectedStages.map(stage => { const records = list.filter(item => item.stage === stage); return <section className={'cc-board-column stage-' + stage.toLowerCase()} key={stage}><header><h2>{stage}</h2><span>{records.length}</span></header><div>{records.length ? records.map(card) : <p className="cc-column-empty">No opportunities here</p>}</div></section>; })}</div> :
      <div className="cc-opportunity-list">{list.map(deal => <button className="desk-item" key={deal.id} onClick={() => onOpenDeal(deal.id)}><strong>{dealLabel(deal)}<small>{deal.name !== dealLabel(deal) ? deal.name : deal.source}</small></strong><span className="cc-badge">{deal.stage}</span><span>{deal.next || 'Set next action'}<small className={isDue(deal, day) ? 'cc-due' : ''}>{dateLabel(deal.due)}</small></span><span>{quoteValue(deal)}<small>Quote</small></span><ChevronRight size={17} /></button>)}</div>}
    <details className="desk-card cc-source-report"><summary>Performance by source</summary><p className="muted">Recorded opportunities and payments. Calls count once per opportunity; won includes delivered work.</p><div className="desk-scroll"><table><thead><tr>{['Source', 'Records', 'Calls', 'Proposed', 'Won', 'Collected'].map(heading => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{channels.map(channel => { const records = data.deals.filter(deal => deal.source === channel); if (!records.length) return null; const result = { qualified: records.filter(deal => deal.held).length, proposals: records.filter(deal => ['issued', 'accepted'].includes(deal.quote?.status)).length, won: records.filter(deal => ['Won', 'Delivered'].includes(deal.stage)).length, paid: invoices.filter(row => row.deal.source === channel).reduce((sum, row) => sum + row.paidCents, 0) }; return <tr key={channel}><th scope="row">{channel}</th><td>{records.length}</td><td>{result.qualified}</td><td>{result.proposals}</td><td>{result.won}</td><td>{moneyCents(result.paid)}</td></tr>; })}</tbody></table></div></details>
  </div>;
}

function ToolsPage({ data, state, upload, busy, dirty, backupCurrent, onImport, focusId }) {
  const [researchOpen, setResearchOpen] = useState(focusId === 'research');
  useEffect(() => { if (focusId === 'research') setResearchOpen(true); }, [focusId]);
  const cloud = state.cloud;
  const channel = cloud?.researchChannel || '';
  const duet = /^chan_[a-zA-Z0-9]{12,60}$/.test(channel) ? 'https://claude.ai/duet/' + channel : /^https:\/\/claude\.ai\/duet\/chan_[A-Za-z0-9]+$/.test(channel) ? channel : 'https://claude.ai/duet';
  return <div className="cc-tools-page">
    <div className="desk-grid">
      <section className="desk-card"><span className="cc-kicker">Keep a second copy</span><h2>Encrypted backup</h2>
        <div className="cc-backup-state"><ShieldCheck size={26} /><div><strong>{cloud ? backupCurrent ? 'Online copy is up to date' : cloud.box ? 'Local changes are not backed up' : 'Create your first online copy' : 'Saved on this device'}</strong><span>{cloud ? 'Owner connected · ' + (cloud.box ? 'Online version ' + cloud.revision : 'No online backup yet') : 'Connect owner access after locking to use online backup.'}</span></div></div>
        <p>Your records are encrypted before they leave this browser. Backups are explicit and do not merge changes from other devices.</p>
        {data.deskMeta?.updatedAt && Number.isFinite(Date.parse(data.deskMeta.updatedAt)) && <p className="muted">Latest saved change: {new Intl.DateTimeFormat('en-AU', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Australia/Brisbane' }).format(new Date(data.deskMeta.updatedAt))} Brisbane time.</p>}
        <div className="row-actions"><button disabled={!cloud || busy || dirty || backupCurrent} onClick={upload}><Cloud size={16} />Back up online</button><button className="secondary" disabled={busy || dirty} onClick={() => download(state.session.previous, 'Deneo-desk-' + today() + '.json')}><ArrowDownToLine size={16} />Download encrypted copy</button></div>
        {dirty && <p className="muted">Save your current changes before creating a backup.</p>}
        <p className="muted">To restore a file or an online copy, lock the desk and use the restore option. Keep your passphrase private and somewhere you can recover it.</p>
      </section>
      <section className="desk-card"><span className="cc-kicker">Workspace connections</span><h2>Open your tools</h2>
        <a className="cc-tool-link" href={duet} target="_blank" rel="noopener noreferrer"><Command size={20} /><span><strong>Claude Duet</strong><small>Research, tailored drafts and approved email actions</small></span><ArrowUpRight size={17} /></a>
        <a className="cc-tool-link" href="https://mail.google.com/" target="_blank" rel="noopener noreferrer"><InboxIcon size={20} /><span><strong>Business email in Gmail</strong><small>Check the From address and final signature before sending</small></span><ArrowUpRight size={17} /></a>
        <a className="cc-tool-link" href="/" target="_blank" rel="noopener noreferrer"><ExternalLink size={20} /><span><strong>Deneo.AI website</strong><small>Public services, portfolio and enquiry form</small></span><ArrowUpRight size={17} /></a>
        <a className="cc-tool-link" href="/admin/legacy" target="_blank" rel="noopener noreferrer"><FileText size={20} /><span><strong>Earlier admin records</strong><small>Access the separate legacy administration system</small></span><ArrowUpRight size={17} /></a>
        <p className="muted">Email actions stay in Gmail and Duet. This workspace does not send email, schedule outreach or import your mailbox automatically.</p>
      </section>
    </div>
    <section className="desk-card"><div className="cc-section-head"><div><span className="cc-kicker">New business</span><h2>Prospect research</h2></div><button className="secondary" onClick={() => setResearchOpen(value => !value)}>{researchOpen ? 'Close research import' : 'Open research import'}<ArrowRight size={16} /></button></div><p>Bring in public evidence, the relevant app capabilities and a tailored proposal. Imported prospects remain on research hold until their contact and permission details have been reviewed.</p></section>
    {researchOpen && <ImportPanel add={onImport} existing={data.deals} channel={cloud?.researchChannel} />}
    <section className="cc-principles"><ShieldCheck size={20} /><p>Private records stay in this encrypted workspace. Client updates are exported explicitly. Consultation times are confirmed by you, and quotes are prepared after scope is understood.</p></section>
  </div>;
}

export default function Workspace({ state, lock }) {
  const [data, setData] = useState(() => normaliseWorkspace(state.data));
  const dataRef = useRef(data);
  const [section, setSection] = useState('overview');
  const [focusId, setFocusId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState('Details');
  const [filter, setFilter] = useState('All');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const [recordDirty, setRecordDirty] = useState(false);
  const [pageDirty, setPageDirty] = useState(false);
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);
  const [inboxCount, setInboxCount] = useState(null);
  const [day, setDay] = useState(today);
  const top = useRef(null);
  const menuButton = useRef(null);
  const nav = useRef(null);
  const dirty = recordDirty || pageDirty;
  const summary = useMemo(() => dashboard(data, day), [data, day]);
  const activeSection = sections.find(item => item.id === section) || sections[0];
  const backupCurrent = !!state.cloud?.box && state.cloud.box === state.session.previous;
  const date = new Intl.DateTimeFormat('en-AU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Australia/Brisbane' }).format(new Date());
  const clearFocus = useCallback(() => setFocusId(null), []);

  useEffect(() => {
    const leave = event => { if (dirty || savingRef.current) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('beforeunload', leave);
    return () => window.removeEventListener('beforeunload', leave);
  }, [dirty]);
  useEffect(() => {
    const clock = () => setDay(today());
    const timer = window.setInterval(clock, 60000);
    document.addEventListener('visibilitychange', clock);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', clock); };
  }, []);
  useEffect(() => {
    const shortcut = event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (!savingRef.current) setPalette(value => !value); } };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const previous = document.activeElement;
    const element = nav.current;
    element?.querySelector('button')?.focus();
    const keys = event => {
      if (event.key === 'Escape') { setMenu(false); event.preventDefault(); }
      if (event.key === 'Tab') {
        const buttons = Array.from(element?.querySelectorAll('a,button:not(:disabled)') || []);
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', keys);
    return () => { document.body.style.overflow = old; document.removeEventListener('keydown', keys); previous?.focus?.(); };
  }, [menu]);
  useEffect(() => { top.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'auto' }); }, [section, draft?.id]);

  function safeLeave(action) {
    if (savingRef.current) return false;
    if (dirty && !window.confirm('Discard unsaved changes?')) return false;
    setRecordDirty(false); setPageDirty(false); setError(''); setStatus(''); setMenu(false);
    action(); return true;
  }
  function openDeal(id = 'new', requestedTab = 'Details', seed = null) {
    safeLeave(() => {
      let record = typeof id === 'object' ? id : id === 'new' ? newDeal() : dataRef.current.deals.find(item => item.id === id);
      if (!record) { setError('That opportunity is no longer available.'); return; }
      if (seed?.clientId) {
        const client = dataRef.current.clients.find(item => item.id === seed.clientId);
        if (client) record = { ...record, clientId: client.id, organisation: client.company, name: client.name, email: client.email, phone: client.phone, url: validSource(client.website) ? client.website : '', source: 'Referral' };
      }
      setSection('pipeline'); setDraft(record); setTab(requestedTab); setFocusId(null);
      setRecordDirty(!dataRef.current.deals.some(item => item.id === record.id) && !!(record.name || record.organisation || record.email || record.brief));
    });
  }
  function navigate(next, focus = null) {
    if (next === section && !draft && focus == null) { setMenu(false); return; }
    if (next === 'pipeline' && (focus === 'new' || focus?.create)) { openDeal('new', 'Details', focus); return; }
    if (!sections.some(item => item.id === next)) return;
    safeLeave(() => { setSection(next); setDraft(null); setFocusId(focus); if (next === 'pipeline' && focus?.stage) setFilter(focus.stage); });
  }
  function target(item) {
    if (!item?.section) return;
    if (item.section === 'pipeline' && item.id) openDeal(item.id, item.tab || 'Details');
    else navigate(item.section, item.id || null);
  }
  async function commit(updater, successText = 'Saved securely on this device.') {
    if (savingRef.current) return false;
    savingRef.current = true; setSaving(true); setStatus(''); setError('');
    try {
      const current = dataRef.current;
      const result = typeof updater === 'function' ? updater(current) : updater;
      if (result === current) return true;
      const next = { ...normaliseWorkspace(result), deskMeta: { ...result.deskMeta, updatedAt: new Date().toISOString() } };
      await persist(state.session, next);
      dataRef.current = next; setData(next); setStatus(successText);
      return true;
    } catch (err) { setError(err.message || 'The change could not be saved. Your existing records are unchanged.'); return false; }
    finally { savingRef.current = false; setSaving(false); }
  }
  async function save() {
    if (!draft) return;
    const { _activityNote, ...record } = draft;
    const current = _activityNote?.trim() ? { ...record, events: [...(record.events || []), { date: today(), text: _activityNote.trim() }] } : record;
    const okay = await commit(previous => {
      if (current.clientId && !previous.clients.some(item => item.id === current.clientId)) throw Error('Choose an existing linked client.');
      if (previous.projects.some(item => item.dealId === current.id && (item.clientId || '') !== (current.clientId || '')) || previous.workTasks.some(item => item.dealId === current.id && (item.clientId || '') !== (current.clientId || ''))) throw Error('This opportunity shares its client with linked work. Keep the same client while those projects or tasks are linked.');
      const exists = previous.deals.some(item => item.id === current.id);
      return withActivity(saveDeal(previous, current), (exists ? 'Updated opportunity · ' : 'Created opportunity · ') + dealLabel(current), { section: 'pipeline', id: current.id });
    }, 'Opportunity saved securely on this device.');
    if (okay) { setDraft(dataRef.current.deals.find(item => item.id === current.id)); setRecordDirty(false); }
  }
  function update(patch) {
    setRecordDirty(true); setStatus(''); setError('');
    setDraft(value => {
      const stage = patch.quote?.status === 'issued' && value.quote?.status !== 'issued' ? 'Proposal' : patch.quote?.status === 'accepted' && value.quote?.status !== 'accepted' ? 'Won' : value.stage;
      return { ...value, stage, ...patch };
    });
  }
  async function importRows(rows) {
    const okay = await commit(previous => {
      const imported = research(rows, previous.deals);
      if (!imported.length) throw Error('No new businesses. Matching names and domains were skipped.');
      return withActivity({ ...previous, deals: [...imported, ...previous.deals] }, 'Imported ' + imported.length + ' researched businesses on hold', { section: 'pipeline' });
    }, 'Research imported on hold. Review each business in the pipeline.');
    if (okay) { setSection('pipeline'); setDraft(null); setFilter('Research'); setFocusId(null); }
    return okay;
  }
  async function convert(id) {
    const okay = await commit(previous => startProject(previous, id), 'Client and delivery project are linked to this opportunity.');
    if (okay) { const project = dataRef.current.projects.find(item => item.dealId === id); if (project) navigate('projects', project.id); }
  }
  async function upload() {
    if (!state.cloud || savingRef.current || dirty || backupCurrent) return;
    if (state.cloud.box && !window.confirm('Replace the online backup with all saved records on this device? This does not merge the two copies.')) return;
    savingRef.current = true; setSaving(true); setStatus(''); setError('');
    try {
      if (localStorage.getItem(vaultKey) !== state.session.previous) throw Error('Newer local records exist. Lock and reopen before backing up.');
      await backup(state.cloud, state.session.previous);
      setStatus('Encrypted backup saved online · version ' + state.cloud.revision);
    } catch (err) { setError(err.message); }
    finally { savingRef.current = false; setSaving(false); }
  }
  const navCounts = { inbox: inboxCount, pipeline: data.deals.filter(item => !['Lost', 'Delivered'].includes(item.stage)).length, clients: data.clients.length, projects: summary.activeProjectCount, tasks: summary.openTaskCount, agenda: summary.dueTodayCount };
  const pageProps = { data, onCommit: commit, busy: saving, onOpenDeal: openDeal, onNavigate: navigate, focusId, onFocusHandled: clearFocus, onDirty: setPageDirty };
  const heading = draft ? dealLabel(draft) : activeSection.label;

  return <div className="cc-shell">
    <a className="cc-skip" href="#desk-workspace">Skip to workspace</a>
    {menu && <button className="cc-menu-backdrop" aria-label="Close navigation" tabIndex={-1} onClick={() => setMenu(false)} />}
    <aside ref={nav} id="desk-navigation" className={'cc-sidebar' + (menu ? ' is-open' : '')} aria-label="Command centre navigation">
      <div className="cc-sidebar-brand"><a href="/" target="_blank" rel="noopener noreferrer" aria-label="Open Deneo.AI website">{brand}</a><button className="cc-icon-button secondary cc-mobile-only" aria-label="Close navigation" onClick={() => setMenu(false)}><X size={19} /></button><span>Command centre</span></div>
      <div className="cc-sidebar-label">Workspace</div>
      <nav>{sections.map(({ id, label, icon: Icon }) => <button key={id} className={'cc-nav-item' + (section === id ? ' is-active' : '')} aria-current={section === id ? 'page' : undefined} disabled={saving} onClick={() => navigate(id)}><Icon size={18} /><span>{label}</span>{navCounts[id] != null && navCounts[id] > 0 && <small>{navCounts[id]}</small>}</button>)}</nav>
      <div className="cc-sidebar-bottom"><div className="cc-owner"><span>DP</span><div><strong>Dene Palmer</strong><small>Deneo.AI</small></div></div><p><ShieldCheck size={14} />Private encrypted workspace</p></div>
    </aside>
    <div className="cc-workarea">
      <header className="desk-top cc-topbar"><div className="cc-top-left"><button ref={menuButton} className="cc-icon-button secondary cc-mobile-only" aria-label="Open navigation" aria-expanded={menu} aria-controls="desk-navigation" onClick={() => setMenu(true)}><Menu size={20} /></button><span className="cc-breadcrumb">Workspace<ChevronRight size={13} /><strong>{activeSection.label}</strong></span></div><div className="cc-top-actions">
        <button className="cc-command-trigger secondary" aria-label="Search workspace" disabled={saving} onClick={() => setPalette(true)}><Search size={16} /><span>Find anything</span><kbd>⌘ / Ctrl K</kbd></button>
        <button className={'cc-backup-button secondary' + (backupCurrent ? ' is-current' : '')} disabled={saving} onClick={() => navigate('tools')} title={state.cloud ? backupCurrent ? 'Online backup is up to date' : 'Back up saved changes online' : 'Encrypted on this device'}><Cloud size={17} /><span>{backupCurrent ? 'Backed up' : state.cloud ? 'Back up' : 'Local copy'}</span></button>
        <button className="cc-lock-button secondary" aria-label="Lock" disabled={saving} onClick={() => safeLeave(lock)}><Lock size={16} /><span>Lock</span></button>
      </div></header>
      <div className="cc-content" id="desk-workspace">
        <div className="cc-page-heading" tabIndex={-1} ref={top}><div>{draft ? <button className="desk-back" disabled={saving} onClick={() => navigate('pipeline')}><ArrowLeft size={15} />All opportunities</button> : <p className="cc-kicker">Deneo.AI <span>·</span> {date}</p>}<h1>{heading}</h1><p>{draft ? draft.source + ' · ' + draft.stage : activeSection.description}</p></div><div className="row-actions">
          {draft ? <button disabled={saving} onClick={save}><Check size={16} />{saving ? 'Saving…' : recordDirty ? 'Save changes' : 'Save record'}</button> : section === 'pipeline' ? <><button className="secondary" onClick={() => navigate('tools', 'research')}>Research import</button><button onClick={() => openDeal('new')}><Plus size={17} />New opportunity</button></> : null}
        </div></div>
        {error && <div className="cc-flash is-error" role="alert">{error}<button className="cc-icon-button" aria-label="Dismiss error" onClick={() => setError('')}><X size={16} /></button></div>}
        {status && <div className="cc-flash" role="status"><Check size={17} /><span>{status}</span><button className="cc-icon-button" aria-label="Dismiss notification" onClick={() => setStatus('')}><X size={16} /></button></div>}
        <fieldset disabled={saving} className="desk-body cc-page-body">
          {section === 'overview' && <Dashboard data={data} day={day} onNavigate={navigate} onOpenDeal={openDeal} onTarget={target} onCompleteTask={id => commit(previous => setTaskStatus(previous, id, 'Done'), 'Task completed.')} busy={saving} cloud={state.cloud} />}
          {section === 'inbox' && <Inbox cloud={state.cloud} deals={data.deals} edit={record => openDeal(record)} onCount={setInboxCount} onOpenDeal={openDeal} />}
          {section === 'pipeline' && (draft ? <Record key={draft.id} deal={draft} update={update} tab={tab} setTab={setTab} data={data} supplier={state.cloud?.supplier} onNavigate={navigate} onStartProject={convert} dirty={recordDirty} busy={saving} /> : <Pipeline data={data} filter={filter} setFilter={setFilter} onOpenDeal={openDeal} onNavigate={navigate} day={day} />)}
          {section === 'clients' && <ClientsPage {...pageProps} />}
          {section === 'projects' && <ProjectsPage {...pageProps} />}
          {section === 'tasks' && <TasksPage {...pageProps} />}
          {section === 'agenda' && <AgendaPage {...pageProps} day={day} />}
          {section === 'finance' && <Finance {...pageProps} />}
          {section === 'tools' && <ToolsPage data={data} state={state} upload={upload} busy={saving} dirty={dirty} backupCurrent={backupCurrent} onImport={importRows} focusId={focusId} />}
        </fieldset>
        {draft && <div className="cc-savebar"><span className={recordDirty ? 'cc-unsaved' : 'muted'}>{recordDirty ? 'Unsaved changes' : data.deals.some(item => item.id === draft.id) ? 'Saved records are encrypted on this device.' : 'New opportunity · not saved yet'}</span><button disabled={saving} onClick={save}><Check size={16} />{saving ? 'Saving…' : 'Save record'}</button></div>}
        <footer className="cc-footer"><span><ShieldCheck size={14} />{saving ? 'Saving encrypted records…' : dirty ? 'Changes waiting to be saved' : 'Encrypted on this device'}</span><span>Brisbane time · AUD</span></footer>
      </div>
    </div>
    {palette && <CommandPalette data={data} sections={sections} onClose={() => setPalette(false)} onTarget={target} />}
  </div>;
}
