import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Command, Search, X } from 'lucide-react';
import { normal } from './pipeline.js';
import { invoiceRows } from './operations.js';

export default function CommandPalette({ data, sections, onClose, onTarget }) {
  const dialog = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const entries = useMemo(() => [
    { id: 'new-opportunity', title: 'New opportunity', type: 'Create', target: { section: 'pipeline', id: 'new' } },
    { id: 'new-project', title: 'New project', type: 'Create', target: { section: 'projects', id: 'new' } },
    { id: 'new-task', title: 'New task', type: 'Create', target: { section: 'tasks', id: 'new' } },
    { id: 'new-client', title: 'New client', type: 'Create', target: { section: 'clients', id: 'new' } },
    { id: 'new-expense', title: 'Record an expense', type: 'Create', target: { section: 'finance', id: 'new-expense' } },
    ...sections.map(item => ({ id: 'page-' + item.id, title: item.label, type: 'Workspace', target: { section: item.id } })),
    ...data.deals.map(item => ({ id: 'deal-' + item.id, title: item.organisation || item.name, detail: [item.name, item.email, item.next].filter(Boolean).join(' · '), type: 'Opportunity · ' + item.stage, target: { section: 'pipeline', id: item.id } })),
    ...data.clients.map(item => ({ id: 'client-' + item.id, title: item.company || item.name, detail: [item.name, item.email].filter(Boolean).join(' · '), type: 'Client', target: { section: 'clients', id: item.id } })),
    ...data.projects.map(item => ({ id: 'project-' + item.id, title: item.title, detail: item.next, type: 'Project · ' + item.status, target: { section: 'projects', id: item.id } })),
    ...data.workTasks.map(item => ({ id: 'task-' + item.id, title: item.title, detail: item.due, type: 'Task · ' + item.status, target: { section: 'tasks', id: item.id } })),
    ...invoiceRows(data).map(item => ({ id: 'invoice-' + item.id, title: item.number, detail: item.buyer, type: 'Invoice · ' + item.status, target: item.target })),
  ], [data, sections]);
  const results = entries.filter(item => !query || normal([item.title, item.detail, item.type].join(' ')).includes(normal(query))).slice(0, 18);
  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
    input.current?.focus();
    return () => { if (element.open) element.close(); };
  }, []);
  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => { document.getElementById('desk-command-' + active)?.scrollIntoView({ block: 'nearest' }); }, [active]);
  function choose(item) {
    if (!item) return;
    onClose();
    onTarget(item.target);
  }
  function keys(event) {
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(index => Math.max(0, Math.min(index + 1, results.length - 1))); }
    if (event.key === 'ArrowUp') { event.preventDefault(); setActive(index => Math.max(index - 1, 0)); }
    if (event.key === 'Enter') { event.preventDefault(); choose(results[active]); }
  }
  return <dialog ref={dialog} className="cc-command-dialog" aria-labelledby="desk-command-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="cc-command-head"><h2 id="desk-command-title"><Command size={18} />Find and open</h2><button className="cc-icon-button secondary" aria-label="Close command search" onClick={onClose}><X size={18} /></button></div>
    <label className="cc-command-search"><Search size={20} /><span className="sr-only">Search the workspace</span><input ref={input} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={keys} placeholder="Search clients, projects, tasks, invoices…" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="desk-command-results" aria-activedescendant={results[active] ? 'desk-command-' + active : undefined} /></label>
    <div id="desk-command-results" role="listbox" aria-label="Workspace results" className="cc-command-results">{results.map((item, index) => <button id={'desk-command-' + index} role="option" aria-selected={active === index} tabIndex={-1} className={'cc-command-result' + (active === index ? ' is-active' : '')} key={item.id} onMouseMove={() => setActive(index)} onClick={() => choose(item)}><span><small>{item.type}</small><strong>{item.title}</strong>{item.detail && <span>{item.detail}</span>}</span><ArrowUpRight size={16} /></button>)}
      {!results.length && <p className="cc-empty-inline">No matches. Try a name, project or invoice reference.</p>}
    </div>
    <div className="cc-command-footer"><span>↑ ↓ to move · Enter to open</span><kbd>Esc</kbd><span>to close</span></div>
  </dialog>;
}
