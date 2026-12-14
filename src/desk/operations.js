import { cents, quoteTotals } from './quotes.js';
import { normal, stages, stopReasons, today } from './pipeline.js';

// These collections live inside the existing encrypted desk payload. Reading an
// older workspace supplies view defaults only; it never rewrites a backup.
const collections = ['clients', 'projects', 'workTasks', 'expenses', 'activity'];
const dayMs = 86400000;
const stamp = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const list = value => Array.isArray(value) ? value : [];
const positiveCents = value => Number.isSafeInteger(value) && value > 0;
const nonnegativeCents = value => Number.isSafeInteger(value) && value >= 0;
const dealLabel = deal => deal.organisation || deal.name || 'Opportunity';
const clientLabel = client => client.company || client.name || 'Client';
const openProject = project => !['Complete', 'On hold'].includes(project.status);

export const CLIENT_STATUSES = ['Active', 'Prospect', 'Past'];
export const PROJECT_STATUSES = ['Planned', 'Active', 'Waiting', 'Review', 'Complete', 'On hold'];
export const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
export const PRIORITIES = ['Low', 'Normal', 'High'];
export const EXPENSE_CATEGORIES = ['Software', 'Hosting', 'Equipment', 'Contractors', 'Marketing', 'Travel', 'Other'];

function validDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value + 'T00:00:00Z')) &&
    new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value;
}

function checkedDay(value) {
  if (!validDate(value)) throw Error('Choose a valid calendar date.');
  return value;
}

function addDays(value, days) {
  return new Date(Date.parse(checkedDay(value) + 'T12:00:00Z') + days * dayMs).toISOString().slice(0, 10);
}

function clean(value, label, maximum = 200, required = false, multiline = false) {
  if (value == null) value = '';
  if (typeof value !== 'string') throw Error('Check ' + label.toLowerCase() + '.');
  const result = value.trim();
  if ((required && !result) || result.length > maximum ||
    (multiline ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f]/).test(result)) {
    throw Error(label + (required && !result ? ' is required.' : ' is too long or contains unsupported characters.'));
  }
  return result;
}

function choose(value, values, label) {
  if (!values.includes(value)) throw Error('Choose a valid ' + label.toLowerCase() + '.');
  return value;
}

function optionalDate(value, label) {
  const result = clean(value, label, 10);
  if (result && !validDate(result)) throw Error('Check ' + label.toLowerCase() + '.');
  return result;
}

function reference(data, collection, value, label) {
  const id = clean(value, label, 150);
  if (id && !data[collection].some(item => item?.id === id)) {
    throw Error('The linked ' + label.toLowerCase() + ' is unavailable. Choose an existing record.');
  }
  return id;
}

function baseRecord(data, collection, input) {
  if (!object(input)) throw Error('This record could not be saved.');
  const id = clean(input.id, 'Record ID', 150, true);
  const old = data[collection].find(item => item?.id === id);
  return { old, value: { ...old, ...input, id } };
}

export function normaliseWorkspace(data) {
  if (!object(data) || !Array.isArray(data.deals) || !Array.isArray(data.stops)) {
    throw Error('This file does not contain a complete Business Desk workspace.');
  }
  const next = { ...data };
  for (const key of collections) {
    if (data[key] === undefined) next[key] = [];
    else if (!Array.isArray(data[key])) {
      throw Error('The ' + key + ' collection needs review. Your saved copy has not been changed.');
    }
  }
  return next;
}

function fresh(defaults, seed) {
  if (!object(seed)) throw Error('Check the new record details.');
  const now = stamp();
  return { id: uid(), createdAt: now, updatedAt: now, ...defaults, ...seed };
}

export const newClient = (seed = {}) => fresh({
  company: '', name: '', email: '', phone: '', website: '', status: 'Active', notes: '',
}, seed);

export const newProject = (seed = {}) => fresh({
  title: '', clientId: '', dealId: '', status: 'Planned', priority: 'Normal',
  startDate: '', dueDate: '', brief: '', next: '', notes: '', milestones: [], links: [],
}, seed);

export const newTask = (seed = {}) => fresh({
  title: '', projectId: '', dealId: '', clientId: '', status: 'To do',
  priority: 'Normal', due: '', notes: '', completedAt: '',
}, seed);

export function newExpense(seed = {}) {
  if (!object(seed)) throw Error('Check the new record details.');
  const amount = seed.amount ?? (nonnegativeCents(seed.amountCents) ? (seed.amountCents / 100).toFixed(2) : '');
  return fresh({
    vendor: '', description: '', category: 'Software', amountCents: 0,
    date: today(), status: 'Paid', paidDate: today(), projectId: '', reference: '',
  }, { ...seed, amount });
}

export function safeLink(value) {
  if (typeof value !== 'string' || value.length > 2000 || /[\x00-\x1f\x7f]/.test(value) ||
      !/^https:\/\//i.test(value.trim()) || /\s/.test(value.trim()) || value.includes('\\')) return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' && !url.username && !url.password && !!url.hostname ? url.href : '';
  } catch { return ''; }
}

export function moneyCents(value) {
  return Number.isSafeInteger(value)
    ? new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value / 100)
    : '—';
}

export function dateLabel(value) {
  if (typeof value !== 'string' || !value) return 'No date';
  const date = validDate(value) ? new Date(value + 'T12:00:00+10:00')
    : validDate(value.slice(0, 10)) && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? new Date(value) : null;
  if (!date || !Number.isFinite(date.getTime())) return 'No date';
  return new Intl.DateTimeFormat('en-AU', {
    weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Australia/Brisbane',
  }).format(date);
}

export function withActivity(data, text, target = {}) {
  const next = normaliseWorkspace(data);
  const message = String(text || '').trim().slice(0, 500);
  if (!message) return data;
  const destination = object(target) ? {
    ...(typeof target.section === 'string' ? { section: target.section.slice(0, 40) } : {}),
    ...(typeof target.id === 'string' ? { id: target.id.slice(0, 150) } : {}),
    ...(typeof target.tab === 'string' ? { tab: target.tab.slice(0, 60) } : {}),
  } : {};
  return {
    ...next,
    activity: [{ id: uid(), at: stamp(), date: today(), text: message, target: destination }, ...next.activity].slice(0, 200),
  };
}

function sameRecord(a, b) {
  if (!a) return false;
  const withoutTime = value => Object.fromEntries(Object.entries(value).filter(([key]) => !['createdAt', 'updatedAt'].includes(key)));
  return JSON.stringify(withoutTime(a)) === JSON.stringify(withoutTime(b));
}

function storeRecord(data, collection, record, old, action, section) {
  if (sameRecord(old, record)) return data;
  const now = stamp();
  const saved = { ...record, createdAt: old?.createdAt || record.createdAt || now, updatedAt: now };
  return withActivity({
    ...data, [collection]: [saved, ...data[collection].filter(item => item?.id !== saved.id)],
  }, action, { section, id: saved.id });
}

function withOpportunityClient(data, dealId, clientId, collection, pending) {
  if (!dealId || !clientId) return data;
  const opportunity = data.deals.find(deal => deal?.id === dealId);
  if (opportunity?.clientId) return data;
  // The explicit client choice may complete an old opportunity's missing link.
  // Check the resulting graph before changing anything; never migrate siblings.
  const candidates = key => collection === key
    ? [...data[key].filter(record => record?.id !== pending.id), pending]
    : data[key];
  const projects = candidates('projects').filter(project => project?.dealId === dealId);
  const projectIds = new Set(projects.map(project => project.id));
  const tasks = candidates('workTasks').filter(task => task &&
    (task.dealId === dealId || projectIds.has(task.projectId)));
  if (projects.some(project => (project.clientId || '') !== clientId) ||
      tasks.some(task => (task.clientId || '') !== clientId)) {
    throw Error('This opportunity has other projects or tasks with a different or unassigned client. Unlink those records from the opportunity before choosing this client.');
  }
  const client = data.clients.find(record => record?.id === clientId);
  return withActivity({
    ...data, deals: data.deals.map(deal => deal?.id === dealId ? { ...deal, clientId } : deal),
  }, 'Linked opportunity to client · ' + clientLabel(client), { section: 'pipeline', id: dealId, tab: 'Details' });
}

export function saveClient(input, record) {
  const data = normaliseWorkspace(input);
  const { old, value } = baseRecord(data, 'clients', record);
  const company = clean(value.company, 'Company', 200);
  const name = clean(value.name, 'Contact name', 150);
  if (!company && !name) throw Error('Enter a company or contact name.');
  const email = clean(value.email, 'Email', 254).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw Error('Check the client email address.');
  const website = clean(value.website, 'Website', 2000);
  if (website && !safeLink(website)) throw Error('Use a complete HTTPS website link without a username or password.');
  const saved = {
    ...value, company, name, email, website: website ? safeLink(website) : '',
    phone: clean(value.phone, 'Phone', 60),
    status: choose(value.status, CLIENT_STATUSES, 'client status'),
    notes: clean(value.notes, 'Client notes', 20000, false, true),
  };
  return storeRecord(data, 'clients', saved, old, (old ? 'Updated client · ' : 'Added client · ') + clientLabel(saved), 'clients');
}

export function saveProject(input, record) {
  const data = normaliseWorkspace(input);
  const { old, value } = baseRecord(data, 'projects', record);
  const title = clean(value.title, 'Project name', 180, true);
  const clientId = reference(data, 'clients', value.clientId, 'Client');
  const dealId = reference(data, 'deals', value.dealId, 'Opportunity');
  const opportunity = data.deals.find(deal => deal?.id === dealId);
  if (opportunity?.clientId && opportunity.clientId !== clientId) {
    throw Error('This project must use the client linked to its opportunity.');
  }
  if (data.workTasks.some(task => task?.projectId === value.id &&
      ((task.clientId || '') !== clientId || (task.dealId || '') !== dealId))) {
    throw Error('This project has tasks with different client or opportunity links. Unlink or move those tasks before changing the project links.');
  }
  const startDate = optionalDate(value.startDate, 'Start date');
  const dueDate = optionalDate(value.dueDate, 'Target date');
  if (startDate && dueDate && dueDate < startDate) throw Error('The project target date must be on or after its start date.');
  if (!Array.isArray(value.milestones) || value.milestones.length > 100 ||
      !Array.isArray(value.links) || value.links.length > 50) {
    throw Error('Use up to 100 milestones and 50 project links.');
  }
  const milestoneIds = new Set(), linkIds = new Set();
  const milestones = value.milestones.map(item => {
    if (!object(item)) throw Error('Check the project milestones.');
    const id = clean(item.id, 'Milestone ID', 150, true);
    if (milestoneIds.has(id)) throw Error('Each milestone needs its own ID.');
    milestoneIds.add(id);
    const combined = { ...list(old?.milestones).find(m => m?.id === id), ...item };
    if (combined.done != null && typeof combined.done !== 'boolean') throw Error('Check the milestone completion state.');
    return { ...combined, id, title: clean(combined.title, 'Milestone name', 180, true),
      due: optionalDate(combined.due, 'Milestone date'), done: combined.done === true };
  });
  const links = value.links.map(item => {
    if (!object(item)) throw Error('Check the project links.');
    const id = clean(item.id, 'Link ID', 150, true);
    if (linkIds.has(id)) throw Error('Each project link needs its own ID.');
    linkIds.add(id);
    const combined = { ...list(old?.links).find(link => link?.id === id), ...item };
    const url = safeLink(combined.url);
    if (!url) throw Error('Use complete HTTPS project links without a username or password.');
    return { ...combined, id, label: clean(combined.label, 'Link label', 150, true), url };
  });
  const saved = {
    ...value, title, clientId, dealId, startDate, dueDate, milestones, links,
    status: choose(value.status, PROJECT_STATUSES, 'project status'),
    priority: choose(value.priority, PRIORITIES, 'priority'),
    brief: clean(value.brief, 'Project brief', 20000, false, true),
    next: clean(value.next, 'Next step', 1000, false, true),
    notes: clean(value.notes, 'Project notes', 30000, false, true),
  };
  const linked = withOpportunityClient(data, dealId, clientId, 'projects', saved);
  return storeRecord(linked, 'projects', saved, old, (old ? 'Updated project · ' : 'Created project · ') + title, 'projects');
}

export function saveTask(input, record) {
  const data = normaliseWorkspace(input);
  const { old, value } = baseRecord(data, 'workTasks', record);
  const title = clean(value.title, 'Task', 180, true);
  const status = choose(value.status, TASK_STATUSES, 'task status');
  const projectId = reference(data, 'projects', value.projectId, 'Project');
  const project = data.projects.find(item => item?.id === projectId);
  const clientId = reference(data, 'clients', value.clientId || project?.clientId || '', 'Client');
  const dealId = reference(data, 'deals', value.dealId || project?.dealId || '', 'Opportunity');
  if (project && (clientId !== (project.clientId || '') || dealId !== (project.dealId || ''))) {
    throw Error('This task must use the client and opportunity linked to its project.');
  }
  const opportunity = data.deals.find(deal => deal?.id === dealId);
  if (opportunity?.clientId && opportunity.clientId !== clientId) {
    throw Error('This task must use the client linked to its opportunity.');
  }
  const saved = {
    ...value, title, projectId, clientId, dealId, status,
    priority: choose(value.priority, PRIORITIES, 'priority'),
    due: optionalDate(value.due, 'Task due date'),
    notes: clean(value.notes, 'Task notes', 20000, false, true),
    completedAt: status === 'Done' ? (old?.status === 'Done' && old.completedAt ? old.completedAt : stamp()) : '',
  };
  const linked = withOpportunityClient(data, dealId, clientId, 'workTasks', saved);
  return storeRecord(linked, 'workTasks', saved, old, (status === 'Done' && old?.status !== 'Done' ? 'Completed task · ' : old ? 'Updated task · ' : 'Added task · ') + title, 'tasks');
}

export function setTaskStatus(data, id, status) {
  const workspace = normaliseWorkspace(data);
  const task = workspace.workTasks.find(item => item?.id === id);
  if (!task) throw Error('This task is no longer available.');
  if (task.status === status && TASK_STATUSES.includes(status)) return data;
  return saveTask(workspace, { ...task, status });
}

export function saveExpense(input, record) {
  const data = normaliseWorkspace(input);
  const { old, value } = baseRecord(data, 'expenses', record);
  const amount = clean(value.amount, 'Expense amount', 12, true);
  const amountCents = cents(amount);
  if (!positiveCents(amountCents)) throw Error('Enter a positive expense amount with up to two decimal places.');
  const date = optionalDate(value.date, 'Expense date');
  if (!date) throw Error('Choose the expense date.');
  const status = choose(value.status, ['Paid', 'Unpaid'], 'payment status');
  const paidDate = status === 'Paid' ? optionalDate(value.paidDate, 'Payment date') : '';
  if (status === 'Paid' && (!paidDate || paidDate > today())) {
    throw Error('Enter when the expense was paid, no later than today.');
  }
  const saved = {
    ...value, amount, amountCents, date, paidDate, status,
    vendor: clean(value.vendor, 'Supplier', 200, true),
    description: clean(value.description, 'Expense description', 1000, true, true),
    category: choose(value.category, EXPENSE_CATEGORIES, 'expense category'),
    projectId: reference(data, 'projects', value.projectId, 'Project'),
    reference: clean(value.reference, 'Receipt or bank reference', 200),
  };
  return storeRecord(data, 'expenses', saved, old, (old ? 'Updated expense · ' : 'Recorded expense · ') + saved.vendor + ' · ' + moneyCents(amountCents), 'finance');
}

export function startProject(input, dealId) {
  const data = normaliseWorkspace(input);
  const deal = data.deals.find(item => item?.id === dealId);
  if (!deal) throw Error('This opportunity is no longer available.');
  const existing = data.projects.find(project => project?.dealId === dealId);
  if (existing) return input;
  if (!['Won', 'Delivered'].includes(deal.stage)) throw Error('Mark the opportunity won before starting its delivery project.');
  let client = deal.clientId ? data.clients.find(item => item?.id === deal.clientId) : null;
  if (deal.clientId && !client) throw Error('Choose an existing client before starting this project.');
  if (!client) {
    const identity = normal(deal.organisation || deal.name);
    const email = normal(deal.email);
    const matches = email && identity ? data.clients.filter(item => item && normal(item.email) === email && normal(item.company || item.name) === identity) : [];
    if (matches.length > 1) throw Error('Several clients match this opportunity. Link the intended client first.');
    client = matches[0] || newClient({
      company: String(deal.organisation || '').slice(0, 200), name: String(deal.name || '').slice(0, 150),
      email: String(deal.email || '').trim(), phone: String(deal.phone || '').slice(0, 60), website: safeLink(deal.url),
    });
  }
  const withClient = data.clients.some(item => item?.id === client.id) ? data : saveClient(data, client);
  const project = newProject({
    title: String(deal.publicName || deal.quote?.focus || dealLabel(deal) + ' project').trim().slice(0, 180),
    clientId: client.id, dealId: deal.id, status: deal.stage === 'Delivered' ? 'Complete' : 'Planned',
    brief: String(deal.quote?.scope || deal.brief || '').slice(0, 20000),
    next: deal.stage === 'Delivered' ? '' : 'Confirm kickoff, scope and the first milestone',
    milestones: list(deal.tasks).filter(task => task && typeof task.name === 'string' && task.name.trim()).slice(0, 100).map(task => ({
      id: uid(), title: task.name.trim().slice(0, 180), due: '', done: task.done === true,
    })),
    links: list(deal.resources).filter(resource => resource && typeof resource.name === 'string' && resource.name.trim() && safeLink(resource.url)).slice(0, 50).map(resource => ({
      id: uid(), label: resource.name.trim().slice(0, 150), url: safeLink(resource.url),
    })),
  });
  return saveProject(withClient, project);
}

export function invoiceRows(input, date = today()) {
  const data = normaliseWorkspace(input);
  checkedDay(date);
  return data.deals.filter(object).flatMap(deal => list(deal.invoices).filter(object).map((invoice, index) => {
    const payments = list(invoice.payments);
    const invalidPayment = payments.some(payment => !object(payment) || !positiveCents(payment.cents) || !validDate(payment.date) ||
      (validDate(invoice.issueDate) && payment.date < invoice.issueDate));
    const paidCents = payments.filter(payment => object(payment) && positiveCents(payment.cents) && validDate(payment.date) && payment.date <= date)
      .reduce((sum, payment) => sum + payment.cents, 0);
    const totalCents = positiveCents(invoice.totalCents) ? invoice.totalCents : null;
    const balanceCents = totalCents == null ? null : totalCents - paidCents;
    const review = totalCents == null || invalidPayment || !Number.isSafeInteger(paidCents) || paidCents > totalCents ||
      !validDate(invoice.issueDate) || !validDate(invoice.dueDate) || invoice.dueDate < invoice.issueDate ||
      (invoice.payments != null && !Array.isArray(invoice.payments));
    const overdue = !review && balanceCents > 0 && invoice.dueDate < date;
    const status = review ? 'Needs review' : balanceCents === 0 ? 'Paid'
      : overdue ? 'Overdue' : paidCents > 0 ? 'Part paid' : 'Awaiting payment';
    return {
      id: 'invoice:' + deal.id + ':' + (invoice.id || invoice.number || index), dealId: deal.id, deal, invoice,
      number: invoice.number || 'Invoice', buyer: invoice.buyer || dealLabel(deal),
      totalCents, paidCents, balanceCents, issueDate: invoice.issueDate || '', dueDate: invoice.dueDate || '',
      status, overdue, target: { section: 'pipeline', id: deal.id, tab: 'Quote & invoice' },
    };
  })).sort((a, b) => (a.dueDate || 'z').localeCompare(b.dueDate || 'z') || a.number.localeCompare(b.number));
}

function validQuoteLines(lines) {
  if (!Array.isArray(lines) || !lines.length) return false;
  const ids = new Set();
  return lines.every(line => {
    if (!object(line) || typeof line.id !== 'string' || !line.id.trim() || ids.has(line.id.trim()) ||
        !['string', 'number'].includes(typeof line.qty) || !['string', 'number'].includes(typeof line.rate)) return false;
    ids.add(line.id.trim());
    const quantity = cents(line.qty), rate = cents(line.rate);
    const product = quantity * rate;
    return positiveCents(quantity) && positiveCents(rate) && Number.isSafeInteger(product) &&
      positiveCents(Math.round(product / 100));
  });
}

export function quoteRows(input, date = today()) {
  const data = normaliseWorkspace(input);
  checkedDay(date);
  return data.deals.filter(deal => object(deal) && object(deal.quote)).map(deal => {
    const quote = deal.quote;
    let totalCents = null;
    // quoteTotals tolerates incomplete editor lines by counting them as zero.
    // A ledger must never present that partial amount as a trusted quote total.
    if (validQuoteLines(quote.lines)) {
      const total = quoteTotals(quote).totalCents;
      if (nonnegativeCents(total)) totalCents = total;
    }
    const unfinished = quote.status === 'draft';
    const review = !['draft', 'issued', 'accepted'].includes(quote.status) ||
      (!unfinished && (!positiveCents(totalCents) || !validDate(quote.issueDate) || !validDate(quote.expires) || quote.expires < quote.issueDate));
    const status = review ? 'Needs review' : unfinished ? 'Draft' : quote.status === 'accepted' ? 'Accepted'
      : quote.expires < date ? 'Expired' : 'Issued';
    return {
      id: 'quote:' + deal.id, dealId: deal.id, deal, quote, number: quote.number || 'Draft quote',
      buyer: quote.buyer || dealLabel(deal), issueDate: quote.issueDate || '', expires: quote.expires || '',
      totalCents, status, target: { section: 'pipeline', id: deal.id, tab: 'Quote & invoice' },
    };
  }).sort((a, b) => (b.issueDate || '').localeCompare(a.issueDate || '') || a.number.localeCompare(b.number));
}

export function cashflow(input, date = today(), months = 6) {
  const data = normaliseWorkspace(input);
  checkedDay(date);
  const count = Math.min(24, Math.max(1, Math.floor(Number(months) || 6)));
  const anchor = new Date(date + 'T12:00:00Z');
  anchor.setUTCDate(1);
  const rows = [];
  for (let i = count - 1; i >= 0; i--) {
    const monthDate = new Date(anchor);
    monthDate.setUTCMonth(anchor.getUTCMonth() - i);
    const month = monthDate.toISOString().slice(0, 7);
    rows.push({ month, label: new Intl.DateTimeFormat('en-AU', { month: 'short', timeZone: 'UTC' }).format(monthDate),
      receivedCents: 0, receiptsCents: 0, expensesCents: 0, netCents: 0 });
  }
  const byMonth = new Map(rows.map(row => [row.month, row]));
  for (const row of invoiceRows(data, date)) {
    if (row.status === 'Needs review') continue;
    for (const payment of list(row.invoice.payments)) {
      if (!validDate(payment?.date) || payment.date > date || !positiveCents(payment.cents)) continue;
      const month = byMonth.get(payment.date.slice(0, 7));
      if (month) month.receivedCents += payment.cents;
    }
  }
  for (const expense of data.expenses) {
    if (!object(expense) || expense.status !== 'Paid' || !validDate(expense.paidDate) || expense.paidDate > date ||
        !positiveCents(expense.amountCents)) continue;
    const month = byMonth.get(expense.paidDate.slice(0, 7));
    if (month) month.expensesCents += expense.amountCents;
  }
  return rows.map(row => ({ ...row, receiptsCents: row.receivedCents, netCents: row.receivedCents - row.expensesCents }));
}

export function agendaItems(input, date = today(), days = 30) {
  const data = normaliseWorkspace(input);
  const end = addDays(date, Math.min(366, Math.max(0, Math.floor(Number(days) || 0))));
  const rows = [];
  const add = row => {
    if (!validDate(row.date) || row.date > end) return;
    rows.push({ time: '', ...row, overdue: row.date < date });
  };
  for (const deal of data.deals.filter(object)) {
    if (deal.stage !== 'Lost' && !deal.held && typeof deal.appointment === 'string') {
      const match = deal.appointment.match(/^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):([0-5]\d)(?::00)?$/);
      if (match && match[1] >= date) add({
        id: 'consultation:' + deal.id, date: match[1], time: match[2] + ':' + match[3],
        type: 'Consultation', title: dealLabel(deal), detail: 'Confirmed 15-minute consultation · Brisbane time',
        target: { section: 'pipeline', id: deal.id, tab: 'Follow-up' },
      });
    }
    if (!['Lost', 'Delivered'].includes(deal.stage) && !stopReasons.includes(deal.outcome) && validDate(deal.due)) add({
      id: 'follow-up:' + deal.id, date: deal.due, type: 'Follow-up', title: deal.next || 'Set the next step',
      detail: dealLabel(deal), target: { section: 'pipeline', id: deal.id, tab: 'Follow-up' },
    });
  }
  for (const task of data.workTasks.filter(object)) {
    if (task.status === 'Done') continue;
    const project = data.projects.find(item => item?.id === task.projectId);
    const client = data.clients.find(item => item?.id === task.clientId);
    add({ id: 'task:' + task.id, date: task.due, type: 'Task', title: task.title || 'Task',
      detail: project?.title || (client ? clientLabel(client) : task.priority + ' priority'),
      priority: task.priority, target: { section: 'tasks', id: task.id } });
  }
  for (const project of data.projects.filter(object)) {
    if (!openProject(project)) continue;
    add({ id: 'project:' + project.id, date: project.dueDate, type: 'Project', title: project.title,
      detail: 'Project target · ' + project.status, target: { section: 'projects', id: project.id } });
    for (const milestone of list(project.milestones).filter(object)) {
      if (milestone.done) continue;
      add({ id: 'milestone:' + project.id + ':' + milestone.id, date: milestone.due, type: 'Milestone',
        title: milestone.title, detail: project.title, target: { section: 'projects', id: project.id } });
    }
  }
  for (const row of invoiceRows(data, date)) {
    if (row.status === 'Needs review' || row.balanceCents <= 0) continue;
    add({ id: row.id, date: row.dueDate, type: 'Invoice', title: row.number,
      detail: row.buyer, amountCents: row.balanceCents, target: row.target });
  }
  return rows.sort((a, b) => a.date.localeCompare(b.date) || (a.time || '24:00').localeCompare(b.time || '24:00') || a.id.localeCompare(b.id));
}

export function dashboard(input, date = today()) {
  const data = normaliseWorkspace(input);
  checkedDay(date);
  const invoices = invoiceRows(data, date);
  const quotes = quoteRows(data, date);
  const validInvoices = invoices.filter(row => row.status !== 'Needs review');
  const openQuotes = quotes.filter(row => row.status === 'Issued' && !['Lost', 'Delivered'].includes(row.deal.stage));
  const flow = cashflow(data, date);
  const month = flow[flow.length - 1];
  const agenda = agendaItems(data, date);
  const stageCounts = Object.fromEntries(stages.map(stage => [stage, data.deals.filter(deal => deal?.stage === stage).length]));
  const legacyActivity = data.deals.filter(object).flatMap(deal => list(deal.events).map((event, i) => (
    object(event) && validDate(event.date) && typeof event.text === 'string' ? {
      id: 'deal-event:' + deal.id + ':' + i, at: event.date + 'T00:00:00+10:00', date: event.date,
      text: (dealLabel(deal) + ' · ' + event.text).slice(0, 500),
      target: { section: 'pipeline', id: deal.id, tab: 'Details' },
    } : null
  )).filter(Boolean));
  const recentActivity = [...data.activity.filter(object), ...legacyActivity]
    .sort((a, b) => (Date.parse(b.at || b.date) || 0) - (Date.parse(a.at || a.date) || 0)).slice(0, 12);
  return {
    date, clientCount: data.clients.length,
    activeClientCount: data.clients.filter(client => client?.status === 'Active').length,
    activeProjectCount: data.projects.filter(project => object(project) && openProject(project)).length,
    openTaskCount: data.workTasks.filter(task => task && task.status !== 'Done').length,
    overdueTaskCount: data.workTasks.filter(task => task && task.status !== 'Done' && validDate(task.due) && task.due < date).length,
    dueTodayCount: agenda.filter(row => row.date === date).length,
    invoiceOutstandingCents: validInvoices.reduce((sum, row) => sum + row.balanceCents, 0),
    overdueInvoiceCents: validInvoices.filter(row => row.overdue).reduce((sum, row) => sum + row.balanceCents, 0),
    totalReceivedCents: validInvoices.reduce((sum, row) => sum + row.paidCents, 0),
    monthReceivedCents: month.receivedCents, monthExpensesCents: month.expensesCents, monthNetCents: month.netCents,
    openQuoteCents: openQuotes.reduce((sum, row) => sum + row.totalCents, 0), openQuoteCount: openQuotes.length,
    recurringCents: data.deals.filter(deal => deal && ['Won', 'Delivered'].includes(deal.stage))
      .reduce((sum, deal) => sum + (cents(deal.monthly || '0') || 0), 0),
    reviewCount: invoices.filter(row => row.status === 'Needs review').length + quotes.filter(row => row.status === 'Needs review').length,
    stageCounts,
    stages: stages.map(stage => ({
      stage, count: stageCounts[stage],
      valueCents: quotes.filter(row => row.deal.stage === stage && ['Issued', 'Accepted'].includes(row.status))
        .reduce((sum, row) => sum + row.totalCents, 0),
    })),
    priorities: agenda.slice(0, 8), agenda, recentActivity, cashflow: flow,
  };
}

export function exportCsv(headers, rows) {
  const cell = value => {
    const raw = value == null ? '' : String(value);
    // Spreadsheet programs interpret leading whitespace before formula markers.
    const neutral = /^[\s\uFEFF]*[=+\-@]/u.test(raw) || /^[\t\r\n]/.test(raw) ? "'" + raw : raw;
    return '"' + neutral.replaceAll('"', '""') + '"';
  };
  return '\uFEFF' + [headers, ...rows].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
