import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Banknote, CalendarDays, ChevronRight, Download, FileText, Plus, Receipt, Search, TrendingUp, X } from 'lucide-react';
import {
  cashflow, dateLabel, EXPENSE_CATEGORIES, exportCsv, invoiceRows, moneyCents,
  newExpense, quoteRows, saveExpense,
} from './operations.js';
import { today } from './pipeline.js';
import { download } from './vault.js';
import './finance.css';

const TABS = ['Invoices', 'Quotes', 'Expenses', 'Cashflow'];
const money = (value, fallback = 'Review') => Number.isSafeInteger(value) ? moneyCents(value) : fallback;
const sum = (rows, key) => rows.reduce((total, row) => total + (Number.isSafeInteger(row[key]) ? row[key] : 0), 0);
const textMatch = (query, values) => values.join(' ').toLocaleLowerCase('en-AU').includes(query.trim().toLocaleLowerCase('en-AU'));
const nameOf = deal => deal.organisation || deal.name || 'Opportunity';
const amountForCsv = value => Number.isSafeInteger(value) ? (value / 100).toFixed(2) : '';
const toneFor = status => ['Paid', 'Accepted'].includes(status) ? 'good'
  : ['Overdue', 'Expired', 'Needs review'].includes(status) ? 'attention'
  : ['Issued', 'Part paid', 'Awaiting payment'].includes(status) ? 'open' : 'muted';

function Status({ children }) {
  return <span className={'fin-status fin-status--' + toneFor(children)}>{children}</span>;
}

function Empty({ icon: Icon = FileText, title, children, action }) {
  return <div className="fin-empty">
    <span className="fin-empty-icon"><Icon size={23} aria-hidden="true" /></span>
    <h3>{title}</h3><p>{children}</p>{action}
  </div>;
}

function Field({ label, value, onChange, type = 'text', children, ...props }) {
  return <label className="desk-field">
    <span>{label}</span>
    {children || (type === 'textarea'
      ? <textarea value={value ?? ''} onChange={event => onChange(event.target.value)} rows={3} {...props} />
      : <input type={type} value={value ?? ''} onChange={event => onChange(event.target.value)} {...props} />)}
  </label>;
}

export default function Finance({
  data, onCommit, busy = false, onOpenDeal, onDirty, focusId, onFocusHandled,
}) {
  const [tab, setTab] = useState('Invoices');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [period, setPeriod] = useState('All dates');
  const [category, setCategory] = useState('All categories');
  const [months, setMonths] = useState(6);
  const [expense, setExpense] = useState(null);
  const [baseline, setBaseline] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [quoteDealId, setQuoteDealId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const savingRef = useRef(false);
  const editorHeading = useRef(null);
  const opener = useRef(null);
  const day = today();
  const invoices = useMemo(() => invoiceRows(data, day), [data, day]);
  const quotes = useMemo(() => quoteRows(data, day), [data, day]);
  const trend = useMemo(() => cashflow(data, day, months), [data, day, months]);
  const expenseRows = data.expenses || [];
  const dirty = !!expense && JSON.stringify(expense) !== baseline;
  const locked = busy || submitting;
  const currentMonth = trend[trend.length - 1] || { receiptsCents: 0, expensesCents: 0, netCents: 0 };
  const validInvoices = invoices.filter(row => row.status !== 'Needs review');
  const outstanding = sum(validInvoices, 'balanceCents');
  const overdue = validInvoices.filter(row => row.overdue && row.balanceCents > 0);
  const reviewCount = invoices.filter(row => row.status === 'Needs review').length
    + quotes.filter(row => row.status === 'Needs review').length;
  const newQuoteOptions = data.deals.filter(deal => !deal.quote);
  const projectNames = new Map((data.projects || []).map(project => [project.id, project.title]));
  const existingExpense = expense && expenseRows.some(row => row.id === expense.id);

  useEffect(() => { onDirty?.(dirty); }, [dirty, onDirty]);
  useEffect(() => () => { onDirty?.(false); }, [onDirty]);
  useEffect(() => { if (expense) editorHeading.current?.focus(); }, [expense?.id]);

  function canLeave() {
    return !dirty || window.confirm('Discard unsaved expense changes?');
  }

  function resetEditor() {
    setExpense(null); setBaseline(''); setError(''); onDirty?.(false);
  }

  function activateView(next, nextStatus = 'All', nextPeriod = 'All dates') {
    resetEditor(); setTab(next); setStatus(nextStatus); setPeriod(nextPeriod);
    setCategory('All categories'); setQuery(''); setNotice('');
  }

  function switchView(next, nextStatus = 'All', nextPeriod = 'All dates') {
    if (locked || !canLeave()) return;
    activateView(next, nextStatus, nextPeriod);
  }

  function activateExpense(record) {
    opener.current = document.activeElement;
    const prepared = { ...record, amount: record.amount || (
      Number.isSafeInteger(record.amountCents) && record.amountCents > 0 ? (record.amountCents / 100).toFixed(2) : ''
    ) };
    setExpense(prepared); setBaseline(JSON.stringify(prepared)); setError(''); setNotice('');
    setTab('Expenses');
  }

  function openExpense(record) {
    if (locked || !canLeave()) return;
    activateExpense(record);
  }

  function closeExpense() {
    if (locked || !canLeave()) return;
    resetEditor();
    if (opener.current instanceof HTMLElement && opener.current.isConnected) opener.current.focus();
  }

  useEffect(() => {
    if (!focusId) return;
    // The parent has already resolved unsaved changes before requesting focus.
    const target = expenseRows.find(row => row.id === focusId);
    if (focusId === 'new-expense') activateExpense(newExpense());
    else if (target) activateExpense(target);
    else if (focusId === 'overdue') activateView('Invoices', 'Overdue');
    else {
      const matchingTab = TABS.find(value => value.toLowerCase() === focusId);
      if (matchingTab) activateView(matchingTab);
    }
    onFocusHandled?.();
  }, [focusId]);

  function changeExpense(key, value) {
    setError(''); setNotice('');
    setExpense(current => {
      const next = { ...current, [key]: value };
      if (key === 'status') next.paidDate = value === 'Paid' ? (current.paidDate || day) : '';
      return next;
    });
  }

  async function save(event) {
    event.preventDefault();
    if (locked || savingRef.current || !expense) return;
    savingRef.current = true; setSubmitting(true); setError('');
    try {
      const saved = await onCommit(current => saveExpense(current, expense), 'Expense saved in your encrypted workspace.');
      if (saved) {
        resetEditor();
        setNotice('Expense saved. The ledger and recorded cash figures have been updated.');
        if (opener.current instanceof HTMLElement && opener.current.isConnected) opener.current.focus();
      }
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'Could not save this expense. Check its details and try again.');
    } finally {
      savingRef.current = false; setSubmitting(false);
    }
  }

  function inPeriod(value) {
    if (period === 'All dates') return true;
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    if (period === 'This month') return value.slice(0, 7) === day.slice(0, 7);
    const since = new Date(Date.parse(day + 'T00:00:00Z') - 89 * 86400000).toISOString().slice(0, 10);
    return value >= since && value <= day;
  }

  const filteredInvoices = invoices.filter(row =>
    (status === 'All' || (status === 'Open' ? row.balanceCents > 0 : row.status === status))
    && inPeriod(row.issueDate) && textMatch(query, [row.number || '', row.buyer || '', nameOf(row.deal || {})])
  ).sort((a, b) => Number(b.overdue) - Number(a.overdue) || (a.dueDate || '9999').localeCompare(b.dueDate || '9999'));

  const filteredQuotes = quotes.filter(row =>
    (status === 'All' || row.status === status) && inPeriod(row.issueDate)
    && textMatch(query, [row.number || '', row.buyer || '', row.quote?.focus || ''])
  ).sort((a, b) => Number(b.status === 'Expired') - Number(a.status === 'Expired') || (b.issueDate || '').localeCompare(a.issueDate || ''));

  const filteredExpenses = expenseRows.filter(row =>
    (status === 'All' || row.status === status)
    && (category === 'All categories' || row.category === category)
    && inPeriod(status === 'Paid' ? row.paidDate : row.date)
    && textMatch(query, [row.vendor || '', row.description || '', row.reference || '', projectNames.get(row.projectId) || ''])
  ).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const visibleRows = tab === 'Invoices' ? filteredInvoices : tab === 'Quotes' ? filteredQuotes : tab === 'Expenses' ? filteredExpenses : trend;
  const statusOptions = tab === 'Invoices'
    ? ['All', 'Open', 'Overdue', 'Part paid', 'Awaiting payment', 'Paid', 'Needs review']
    : tab === 'Quotes' ? ['All', 'Draft', 'Issued', 'Accepted', 'Expired', 'Needs review'] : ['All', 'Paid', 'Unpaid'];

  function exportView() {
    if (locked || !visibleRows.length) return;
    let headers, rows;
    if (tab === 'Invoices') {
      headers = ['Invoice', 'Client', 'Issued', 'Due', 'Total AUD', 'Received AUD', 'Balance AUD', 'Status'];
      rows = filteredInvoices.map(row => [row.number, row.buyer, row.issueDate, row.dueDate,
        amountForCsv(row.totalCents), amountForCsv(row.paidCents), amountForCsv(row.balanceCents), row.status]);
    } else if (tab === 'Quotes') {
      headers = ['Quote', 'Client', 'Issued', 'Valid until', 'Total AUD', 'Status'];
      rows = filteredQuotes.map(row => [row.number, row.buyer, row.issueDate, row.expires, amountForCsv(row.totalCents), row.status]);
    } else if (tab === 'Expenses') {
      headers = ['Date', 'Supplier', 'Description', 'Category', 'Amount AUD', 'Status', 'Paid on', 'Project', 'Reference'];
      rows = filteredExpenses.map(row => [row.date, row.vendor, row.description, row.category,
        amountForCsv(row.amountCents), row.status, row.paidDate, projectNames.get(row.projectId) || '', row.reference]);
    } else {
      headers = ['Month', 'Receipts AUD', 'Paid expenses AUD', 'Recorded net cash AUD'];
      rows = trend.map(row => [row.month, amountForCsv(row.receiptsCents), amountForCsv(row.expensesCents), amountForCsv(row.netCents)]);
    }
    try {
      download(exportCsv(headers, rows), 'Deneo-' + tab.toLowerCase() + '-' + day + '.csv', 'text/csv;charset=utf-8');
      setNotice('Exported ' + rows.length + ' rows. This CSV is a readable local copy.');
    } catch {
      setError('The export could not be prepared. Your saved records have not changed.');
    }
  }

  function tabKey(event, index) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') next = (index + TABS.length - 1) % TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TABS.length - 1;
    else return;
    event.preventDefault();
    if (locked || !canLeave()) return;
    resetEditor(); setTab(TABS[next]); setStatus('All'); setPeriod('All dates'); setQuery(''); setCategory('All categories');
    document.getElementById('fin-tab-' + next)?.focus();
  }

  return <div className="fin-page">
    <div className="fin-intro">
      <div><p className="fin-kicker">Recorded finances · AUD</p>
        <h2>Cash and commitments</h2>
        <p>Follow client payments, outstanding invoices and project costs.</p></div>
      <button type="button" disabled={locked} onClick={() => openExpense(newExpense())}><Plus size={17} /> New expense</button>
    </div>

    <div className="fin-stats">
      <button type="button" className="fin-stat" disabled={locked} onClick={() => switchView('Invoices', 'Open')}>
        <span><FileText size={17} /> Outstanding</span><strong>{money(outstanding)}</strong>
        <small>{validInvoices.filter(row => row.balanceCents > 0).length} open {validInvoices.filter(row => row.balanceCents > 0).length === 1 ? 'invoice' : 'invoices'} <ChevronRight size={14} /></small>
      </button>
      <button type="button" className={'fin-stat' + (overdue.length ? ' fin-stat--attention' : '')} disabled={locked} onClick={() => switchView('Invoices', 'Overdue')}>
        <span><CalendarDays size={17} /> Overdue</span><strong>{money(sum(overdue, 'balanceCents'))}</strong>
        <small>{overdue.length ? overdue.length + (overdue.length === 1 ? ' invoice to review' : ' invoices to review') : 'No overdue balance'} <ChevronRight size={14} /></small>
      </button>
      <button type="button" className="fin-stat fin-stat--accent" disabled={locked} onClick={() => switchView('Cashflow')}>
        <span><Banknote size={17} /> Collected this month</span><strong>{money(currentMonth.receiptsCents)}</strong>
        <small>Actual payments recorded <ChevronRight size={14} /></small>
      </button>
      <button type="button" className="fin-stat" disabled={locked} onClick={() => switchView('Expenses', 'Paid', 'This month')}>
        <span><Receipt size={17} /> Paid costs this month</span><strong>{money(currentMonth.expensesCents)}</strong>
        <small>Recorded business expenses <ChevronRight size={14} /></small>
      </button>
    </div>

    {reviewCount > 0 && <div className="fin-review-note"><AlertCircle size={18} aria-hidden="true" />
      <p>{reviewCount} documents need review. Incomplete invoice values are excluded from the totals.</p></div>}

    <div className="fin-section-top">
      <div className="fin-tabs" role="tablist" aria-label="Finance views">
        {TABS.map((value, index) => <button type="button" key={value} id={'fin-tab-' + index} role="tab"
          aria-selected={tab === value} aria-controls={'fin-panel-' + value.toLowerCase()} tabIndex={tab === value ? 0 : -1}
          disabled={locked} onKeyDown={event => tabKey(event, index)}
          onClick={() => { if (value !== tab) switchView(value); }}>
          {value}<span>{value === 'Invoices' ? invoices.length : value === 'Quotes' ? quotes.length : value === 'Expenses' ? expenseRows.length : months + 'm'}</span>
        </button>)}
      </div>
      <button type="button" className="secondary fin-export" disabled={locked || !visibleRows.length} onClick={exportView}>
        <Download size={16} /> Export view
      </button>
    </div>

    {notice && <p role="status" className="fin-notice">{notice}</p>}
    {error && !expense && <p role="alert">{error}</p>}

    <section className="fin-panel" id={'fin-panel-' + tab.toLowerCase()} role="tabpanel" aria-labelledby={'fin-tab-' + TABS.indexOf(tab)}>
      {expense && tab === 'Expenses' && <section className="desk-card fin-editor" aria-labelledby="fin-expense-heading">
        <div className="fin-editor-head">
          <div><p className="fin-kicker">Business expense</p><h3 id="fin-expense-heading" tabIndex={-1} ref={editorHeading}>{existingExpense ? 'Edit expense' : 'Record an expense'}</h3></div>
          <button type="button" className="secondary" aria-label="Close expense editor" disabled={locked} onClick={closeExpense}><X size={17} /></button>
        </div>
        <form onSubmit={save}>
          <fieldset disabled={locked} className="fin-form-grid">
            <Field label="Supplier" value={expense.vendor} onChange={value => changeExpense('vendor', value)} required maxLength={200} autoComplete="off" />
            <Field label="Amount (AUD)" value={expense.amount} onChange={value => changeExpense('amount', value)}
              inputMode="decimal" required maxLength={11} placeholder="0.00" pattern="[0-9]+(\.[0-9]{1,2})?" />
            <Field label="Description" type="textarea" value={expense.description} onChange={value => changeExpense('description', value)} required maxLength={1000} />
            <Field label="Category"><select value={expense.category} onChange={event => changeExpense('category', event.target.value)}>
              {EXPENSE_CATEGORIES.map(value => <option key={value}>{value}</option>)}
            </select></Field>
            <Field label="Expense date" type="date" value={expense.date} onChange={value => changeExpense('date', value)} required />
            <Field label="Payment status"><select value={expense.status} onChange={event => changeExpense('status', event.target.value)}>
              <option>Paid</option><option>Unpaid</option>
            </select></Field>
            {expense.status === 'Paid' && <Field label="Paid on" type="date" value={expense.paidDate}
              onChange={value => changeExpense('paidDate', value)} max={day} required />}
            <Field label="Project"><select value={expense.projectId || ''} onChange={event => changeExpense('projectId', event.target.value)}>
              <option value="">General business cost</option>
              {(data.projects || []).map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
            </select></Field>
            <Field label="Receipt or payment reference" value={expense.reference} onChange={value => changeExpense('reference', value)} maxLength={200} />
          </fieldset>
          <p className="muted">Paid expenses enter the cash view on their payment date. Keep the original receipt with your business records.</p>
          {error && <p role="alert">{error}</p>}
          <div className="row-actions">
            <button type="submit" disabled={locked}><Receipt size={16} />{locked ? 'Saving…' : 'Save expense'}</button>
            <button type="button" className="secondary" disabled={locked} onClick={closeExpense}>Cancel</button>
            {dirty && <span className="fin-unsaved">Unsaved changes</span>}
          </div>
        </form>
      </section>}

      {tab !== 'Cashflow' && <div className={'fin-filters' + (tab === 'Expenses' ? ' fin-filters--expenses' : '')}>
        <label className="fin-search"><span>Search {tab.toLowerCase()}</span><span className="fin-search-control">
          <Search size={17} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.target.value)}
            placeholder={tab === 'Expenses' ? 'Supplier, project or reference' : 'Client or document number'} />
        </span></label>
        <Field label="Status"><select value={status} onChange={event => setStatus(event.target.value)}>
          {statusOptions.map(value => <option key={value}>{value}</option>)}
        </select></Field>
        <Field label={tab === 'Expenses' && status === 'Paid' ? 'Payment dates' : tab === 'Expenses' ? 'Expense dates' : 'Issue dates'}>
          <select value={period} onChange={event => setPeriod(event.target.value)}>
            <option>All dates</option><option>This month</option><option>Last 90 days</option>
          </select></Field>
        {tab === 'Expenses' && <Field label="Category"><select value={category} onChange={event => setCategory(event.target.value)}>
          <option>All categories</option>{EXPENSE_CATEGORIES.map(value => <option key={value}>{value}</option>)}
        </select></Field>}
      </div>}

      {tab === 'Invoices' && <div className="desk-card fin-ledger">
        <div className="fin-ledger-head"><div><h3>Client invoices</h3><p>Open a record to view its document or record a payment.</p></div><span className="fin-count">{filteredInvoices.length} shown</span></div>
        {!filteredInvoices.length ? <Empty icon={Receipt} title={invoices.length ? 'No matching invoices' : 'Your invoice ledger starts here'}
          action={!invoices.length ? <button type="button" className="secondary" onClick={() => switchView('Quotes')}>View quotes <ArrowUpRight size={15} /></button> : null}>
          {invoices.length ? 'Try another status, date range or search.' : 'Create an invoice from accepted work in a client’s opportunity. Its balance and payments will appear here.'}
        </Empty> : <div className="fin-table-scroll" tabIndex={0} role="region" aria-label="Client invoices">
          <table className="fin-table"><thead><tr><th scope="col">Invoice / client</th><th scope="col">Due</th><th scope="col">Status</th><th scope="col" className="fin-money">Total</th><th scope="col" className="fin-money">Received</th><th scope="col" className="fin-money">Balance</th><th scope="col"><span className="fin-sr-only">Actions</span></th></tr></thead>
            <tbody>{filteredInvoices.map(row => <tr key={row.id}>
              <td><strong>{row.number || 'Reference missing'}</strong><span className="fin-cell-detail">{row.buyer || nameOf(row.deal || {})}</span></td>
              <td><span className={row.overdue ? 'fin-overdue' : ''}>{dateLabel(row.dueDate)}</span><span className="fin-cell-detail">Issued {dateLabel(row.issueDate)}</span></td>
              <td><Status>{row.status}</Status></td><td className="fin-money">{money(row.totalCents)}</td><td className="fin-money">{money(row.paidCents)}</td><td className="fin-money fin-balance">{money(row.balanceCents)}</td>
              <td><button type="button" className="secondary fin-row-action" disabled={locked} onClick={() => onOpenDeal(row.dealId, 'Quote & invoice')} aria-label={'Manage invoice ' + row.number + ' for ' + row.buyer}>Manage <ChevronRight size={15} /></button></td>
            </tr>)}</tbody>
          </table>
        </div>}
      </div>}

      {tab === 'Quotes' && <>
        <section className="desk-card fin-quote-launch">
          <div><h3>Prepare a scoped quote</h3><p>Use the client’s opportunity to keep the brief, terms and accepted work together.</p></div>
          {newQuoteOptions.length ? <div className="fin-quote-controls">
            <Field label="Opportunity"><select value={quoteDealId} onChange={event => setQuoteDealId(event.target.value)}>
              <option value="">Choose an opportunity</option>{newQuoteOptions.map(deal => <option key={deal.id} value={deal.id}>{nameOf(deal)}</option>)}
            </select></Field>
            <button type="button" disabled={locked || !quoteDealId} onClick={() => onOpenDeal(quoteDealId, 'Quote & invoice')}>Prepare quote <ArrowUpRight size={16} /></button>
          </div> : <button type="button" className="secondary" disabled={locked} onClick={() => onOpenDeal('new', 'Details')}><Plus size={16} /> New opportunity</button>}
        </section>
        <div className="desk-card fin-ledger">
          <div className="fin-ledger-head"><div><h3>Quotes and decisions</h3><p>Drafts, issued offers and recorded client acceptance.</p></div><span className="fin-count">{filteredQuotes.length} shown</span></div>
          {!filteredQuotes.length ? <Empty title={quotes.length ? 'No matching quotes' : 'No quotes recorded yet'}>
            {quotes.length ? 'Try another status, date range or search.' : 'Choose an opportunity above, define the scope and prepare its quote. Pricing remains private until you decide to share it.'}
          </Empty> : <div className="fin-table-scroll" tabIndex={0} role="region" aria-label="Project quotes">
            <table className="fin-table"><thead><tr><th scope="col">Quote / client</th><th scope="col">Issued</th><th scope="col">Valid until</th><th scope="col">Status</th><th scope="col" className="fin-money">Total</th><th scope="col"><span className="fin-sr-only">Actions</span></th></tr></thead>
              <tbody>{filteredQuotes.map(row => <tr key={row.id}>
                <td><strong>{row.number || 'New quote'}</strong><span className="fin-cell-detail">{row.buyer || nameOf(row.deal || {})}</span></td>
                <td>{dateLabel(row.issueDate)}</td><td className={row.status === 'Expired' ? 'fin-overdue' : ''}>{dateLabel(row.expires)}</td>
                <td><Status>{row.status}</Status></td><td className="fin-money fin-balance">{money(row.totalCents, row.status === 'Draft' ? 'Not priced' : 'Review')}</td>
                <td><button type="button" className="secondary fin-row-action" disabled={locked} onClick={() => onOpenDeal(row.dealId, 'Quote & invoice')} aria-label={'Open quote ' + row.number + ' for ' + row.buyer}>Open <ChevronRight size={15} /></button></td>
              </tr>)}</tbody>
            </table>
          </div>}
        </div>
      </>}

      {tab === 'Expenses' && <div className="desk-card fin-ledger">
        <div className="fin-ledger-head"><div><h3>Business costs</h3><p>General expenses and costs linked to a project.</p></div>
          <div className="fin-ledger-total"><span>{filteredExpenses.length} shown</span><strong>{money(sum(filteredExpenses, 'amountCents'))}</strong></div>
        </div>
        {!filteredExpenses.length ? <Empty icon={Receipt} title={expenseRows.length ? 'No matching expenses' : 'Keep project costs in view'}
          action={!expenseRows.length && !expense ? <button type="button" className="secondary" disabled={locked} onClick={() => openExpense(newExpense())}><Plus size={16} /> Record first expense</button> : null}>
          {expenseRows.length ? 'Try another supplier, category, payment status or date range.' : 'Record software, hosting, contractors and other business expenses. Link a cost to a project when it belongs there.'}
        </Empty> : <div className="fin-table-scroll" tabIndex={0} role="region" aria-label="Business expenses">
          <table className="fin-table"><thead><tr><th scope="col">Supplier / description</th><th scope="col">Date</th><th scope="col">Category / project</th><th scope="col">Status</th><th scope="col" className="fin-money">Amount</th><th scope="col"><span className="fin-sr-only">Actions</span></th></tr></thead>
            <tbody>{filteredExpenses.map(row => <tr key={row.id}>
              <td><strong>{row.vendor || 'Supplier to confirm'}</strong><span className="fin-cell-detail">{row.description}</span>{row.reference && <span className="fin-cell-detail">{row.reference}</span>}</td>
              <td>{dateLabel(row.date)}{row.status === 'Paid' && <span className="fin-cell-detail">Paid {dateLabel(row.paidDate)}</span>}</td>
              <td>{row.category}<span className="fin-cell-detail">{projectNames.get(row.projectId) || 'General business'}</span></td>
              <td><Status>{row.status}</Status></td><td className="fin-money fin-balance">{money(row.amountCents)}</td>
              <td><button type="button" className="secondary fin-row-action" disabled={locked} onClick={() => openExpense(row)} aria-label={'Edit expense for ' + row.vendor}>Edit <ChevronRight size={15} /></button></td>
            </tr>)}</tbody>
          </table>
        </div>}
      </div>}

      {tab === 'Cashflow' && <Cashflow rows={trend} months={months} setMonths={setMonths} />}
    </section>
    <p className="fin-footnote">Amounts are based on saved records. CSV exports are readable files. Invoice and quote documents retain their recorded supplier and GST treatment.</p>
  </div>;
}

function Cashflow({ rows, months, setMonths }) {
  const maximum = Math.max(1, ...rows.flatMap(row => [row.receiptsCents, row.expensesCents]));
  const hasMovements = rows.some(row => row.receiptsCents || row.expensesCents);
  const receipts = sum(rows, 'receiptsCents'), costs = sum(rows, 'expensesCents');
  return <section className="desk-card fin-cashflow">
    <div className="fin-ledger-head">
      <div><p className="fin-kicker">Cash movements</p><h3>Received and paid</h3><p>Payments received and expenses paid, grouped by their actual recorded dates.</p></div>
      <Field label="Period"><select value={months} onChange={event => setMonths(Number(event.target.value))}>
        <option value={6}>Last 6 months</option><option value={12}>Last 12 months</option>
      </select></Field>
    </div>
    <div className="fin-cash-totals">
      <div><span>Receipts</span><strong>{money(receipts)}</strong></div>
      <div><span>Paid expenses</span><strong>{money(costs)}</strong></div>
      <div><span>Recorded net cash</span><strong className={receipts - costs < 0 ? 'fin-overdue' : ''}>{money(receipts - costs)}</strong></div>
    </div>
    {hasMovements ? <>
      <div className="fin-chart-key"><span><i className="fin-key-receipts" />Receipts</span><span><i className="fin-key-expenses" />Paid expenses</span></div>
      <div className="fin-chart-scroll">
        <div className="fin-chart" style={{ '--fin-months': rows.length }} aria-hidden="true">
          {rows.map(row => <div className="fin-chart-month" key={row.month}>
            <div className="fin-bars">
              <span className="fin-bar-receipts" style={{ height: (row.receiptsCents / maximum * 100) + '%', minHeight: row.receiptsCents > 0 ? '3px' : 0 }} />
              <span className="fin-bar-expenses" style={{ height: (row.expensesCents / maximum * 100) + '%', minHeight: row.expensesCents > 0 ? '3px' : 0 }} />
            </div><span>{row.label}</span>
          </div>)}
        </div>
      </div>
    </> : <Empty icon={TrendingUp} title="No recorded cash movements">
      Record a client payment or a paid expense to build this view. Quotes and unpaid invoices do not count as cash received.
    </Empty>}
    <div className="fin-table-scroll" tabIndex={0} role="region" aria-label="Monthly cash movements">
      <table className="fin-table fin-cash-table">
        <caption className="fin-sr-only">Monthly receipts, paid expenses and recorded net cash in Australian dollars</caption>
        <thead><tr><th scope="col">Month</th><th scope="col" className="fin-money">Receipts</th><th scope="col" className="fin-money">Paid expenses</th><th scope="col" className="fin-money">Recorded net cash</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.month}><th scope="row">{new Date(row.month + '-01T12:00:00Z').toLocaleDateString('en-AU', { month: 'long', year: 'numeric', timeZone: 'Australia/Brisbane' })}</th>
          <td className="fin-money">{money(row.receiptsCents)}</td><td className="fin-money">{money(row.expensesCents)}</td>
          <td className={'fin-money fin-balance' + (row.netCents < 0 ? ' fin-overdue' : '')}>{money(row.netCents)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="muted">Recorded net cash is receipts less paid expenses in this view. It is not an accounting profit or tax calculation.</p>
  </section>;
}
