import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normaliseWorkspace, newClient, newProject, newTask, newExpense,
  saveClient, saveProject, saveTask, saveExpense, setTaskStatus, startProject,
  withActivity, invoiceRows, quoteRows, agendaItems, dashboard, cashflow,
  exportCsv, safeLink, dateLabel, moneyCents,
} from '../src/desk/operations.js';
import { today } from '../src/desk/pipeline.js';

const empty = () => ({ deals: [], stops: [] });
const workspace = patch => normaliseWorkspace({ ...empty(), ...patch });
const freeze = value => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(freeze);
  }
  return value;
};
const client = patch => newClient({ id: 'client-1', company: 'Demo AV', name: 'Example Owner', email: 'owner@example.com', ...patch });
const project = patch => newProject({ id: 'project-1', title: 'Hire operations', ...patch });
const task = patch => newTask({ id: 'task-1', title: 'Confirm inventory import', ...patch });
const expense = patch => newExpense({ id: 'expense-1', vendor: 'Demo supplier', description: 'Hosting service', amount: '10.25', ...patch });
const quote = patch => ({
  number: 'Q-EXAMPLE', status: 'accepted', tax: 'none', buyer: 'Demo AV',
  issueDate: '2026-11-01', expires: '2026-12-31',
  lines: [{ id: 'line-1', description: 'Scoped delivery', qty: '1', rate: '1000.00' }],
  ...patch,
});
const invoice = patch => ({
  id: 'invoice-1', number: 'INV-EXAMPLE', buyer: 'Demo AV',
  issueDate: '2026-11-01', dueDate: '2026-12-14', totalCents: 100000, payments: [],
  ...patch,
});
const deal = patch => ({
  id: 'deal-1', organisation: 'Demo AV', name: 'Example Owner', email: 'owner@example.com',
  stage: 'Won', brief: 'Make equipment changes easier', events: [], tasks: [], ...patch,
});

test('legacy encrypted workspace receives optional view collections without rewriting existing data', () => {
  const source = freeze({
    deals: [deal({ custom: { keep: true } })], stops: [{ email: 'stopped@example.com', reason: 'Unsubscribed' }],
    deskMeta: { schema: 1 }, unknownFutureField: { keep: ['everything'] },
  });
  const before = structuredClone(source);
  const view = normaliseWorkspace(source);
  assert.equal(view.deals, source.deals);
  assert.equal(view.stops, source.stops);
  assert.equal(view.unknownFutureField, source.unknownFutureField);
  for (const key of ['clients', 'projects', 'workTasks', 'expenses', 'activity']) assert.deepEqual(view[key], []);
  assert.deepEqual(source, before);
  assert.equal(Object.hasOwn(source, 'clients'), false);
});

test('normalisation rejects malformed existing collections instead of replacing them', () => {
  for (const key of ['clients', 'projects', 'workTasks', 'expenses', 'activity']) {
    const source = freeze({ ...empty(), [key]: { existing: 'data' } });
    assert.throws(() => normaliseWorkspace(source), /collection needs review/);
    assert.deepEqual(source[key], { existing: 'data' });
  }
  for (const bad of [null, [], {}, { deals: [], stops: {} }]) assert.throws(() => normaliseWorkspace(bad));
});

test('saving clients is immutable and preserves unknown fields and original creation time', () => {
  const original = client({
    createdAt: '2025-01-01T10:00:00Z', updatedAt: '2025-01-02T10:00:00Z',
    custom: { billing: 'retain' }, notes: 'Old note',
  });
  const source = freeze(workspace({
    clients: [original], deals: [deal()], stops: [{ email: 'stopped@example.com' }], customRoot: 9,
  }));
  const result = saveClient(source, { id: original.id, notes: 'Updated note' });
  assert.equal(result.clients[0].notes, 'Updated note');
  assert.deepEqual(result.clients[0].custom, original.custom);
  assert.equal(result.clients[0].createdAt, original.createdAt);
  assert.notEqual(result.clients[0].updatedAt, original.updatedAt);
  assert.equal(result.deals, source.deals);
  assert.equal(result.stops, source.stops);
  assert.equal(result.customRoot, 9);
  assert.equal(source.clients[0].notes, 'Old note');
  assert.equal(result.activity.length, 1);
  const repeated = saveClient(result, result.clients[0]);
  assert.deepEqual(repeated, result);
  assert.equal(repeated.activity.length, 1);
});

test('client identity and plain text validation reject incomplete or malformed records', () => {
  assert.throws(() => saveClient(empty(), newClient()), /company or contact name/);
  assert.throws(() => saveClient(empty(), client({ email: 'not an address' })), /email address/);
  assert.throws(() => saveClient(empty(), client({ company: 'x'.repeat(201) })), /too long/);
  assert.throws(() => saveClient(empty(), client({ name: 'Name\nInjected' })), /unsupported/);
  assert.throws(() => saveClient(empty(), client({ website: 'https://user:pass@example.com' })), /HTTPS/);
  const saved = saveClient(empty(), client({ email: 'OWNER@EXAMPLE.COM ', website: 'https://example.com/path' }));
  assert.equal(saved.clients[0].email, 'owner@example.com');
  assert.equal(saved.clients[0].website, 'https://example.com/path');
});

test('project saves validate references, real calendar dates and nested links without erasing metadata', () => {
  const source = workspace({
    clients: [client()], deals: [deal({ stage: 'Enquiry' })],
    projects: [project({
      clientId: 'client-1', dealId: 'deal-1', custom: 'keep',
      milestones: [{ id: 'm1', title: 'Scope agreed', due: '', done: false, privateNote: 'keep' }],
      links: [{ id: 'l1', label: 'Preview', url: 'https://example.com', version: 2 }],
    })],
  });
  const saved = saveProject(freeze(source), {
    id: 'project-1', startDate: '2028-02-29', dueDate: '2028-03-01',
    milestones: [{ id: 'm1', title: 'Scope confirmed', due: '2028-03-01', done: true }],
    links: [{ id: 'l1', label: 'Current preview', url: 'https://example.com/preview' }],
  });
  assert.equal(saved.projects[0].custom, 'keep');
  assert.equal(saved.projects[0].milestones[0].privateNote, 'keep');
  assert.equal(saved.projects[0].links[0].version, 2);
  assert.equal(saved.projects[0].dealId, 'deal-1');
  for (const bad of [
    { clientId: 'missing' }, { dealId: 'missing' }, { startDate: '2026-02-29' },
    { startDate: '2026-12-14', dueDate: '2026-12-13' },
    { links: [{ id: 'x', label: 'Unsafe', url: 'javascript:alert(1)' }] },
    { milestones: [{ id: 'x', title: 'A', due: '', done: false }, { id: 'x', title: 'B', due: '', done: false }] },
  ]) assert.throws(() => saveProject(source, { ...source.projects[0], ...bad }));
  assert.equal(source.projects[0].milestones[0].done, false);
});

test('project reassignment cannot strand tasks or contradict its opportunity client', () => {
  let source = workspace({
    clients: [client(), client({ id: 'client-2', company: 'Second business' })],
    deals: [deal({ clientId: 'client-1' }), deal({ id: 'deal-2', clientId: 'client-1' })],
    projects: [project({ clientId: 'client-1', dealId: 'deal-1' })],
  });
  source = freeze(saveTask(source, task({ projectId: 'project-1' })));
  const before = structuredClone(source);
  assert.throws(() => saveProject(source, { id: 'project-1', clientId: 'client-2' }), /client linked to its opportunity/);
  assert.throws(() => saveProject(source, { id: 'project-1', clientId: '' }), /client linked to its opportunity/);
  assert.throws(() => saveProject(source, { id: 'project-1', dealId: 'deal-2' }), /tasks with different/);
  assert.throws(() => saveProject(source, { id: 'project-1', dealId: '' }), /tasks with different/);
  assert.deepEqual(source, before);
  assert.equal(setTaskStatus(source, 'task-1', 'Done').workTasks[0].status, 'Done');
  const edited = saveProject(source, { id: 'project-1', title: 'Updated delivery plan' });
  assert.equal(edited.workTasks, source.workTasks);
  assert.equal(setTaskStatus(edited, 'task-1', 'Done').workTasks[0].status, 'Done');
});

test('assigning previously unassigned projects preserves task ownership unless links already agree', () => {
  const source = freeze(workspace({
    clients: [client()], deals: [deal({ clientId: 'client-1' })],
    projects: [project()], workTasks: [task({ projectId: 'project-1' })],
  }));
  assert.throws(() => saveProject(source, {
    id: 'project-1', clientId: 'client-1', dealId: 'deal-1',
  }), /tasks with different/);
  assert.equal(source.workTasks[0].clientId, '');
  assert.equal(source.projects[0].clientId, '');
  const withoutTasks = { ...source, workTasks: [] };
  const linked = saveProject(withoutTasks, { id: 'project-1', clientId: 'client-1', dealId: 'deal-1' });
  assert.equal(linked.projects[0].clientId, 'client-1');
  const alreadyMatching = {
    ...source, workTasks: [task({ projectId: 'project-1', clientId: 'client-1', dealId: 'deal-1' })],
  };
  assert.doesNotThrow(() => saveProject(alreadyMatching, {
    id: 'project-1', clientId: 'client-1', dealId: 'deal-1',
  }));
});

test('tasks cannot introduce contradictory opportunity or project ownership', () => {
  const source = freeze(workspace({
    clients: [client(), client({ id: 'client-2', company: 'Second business' })],
    deals: [deal({ clientId: 'client-1' })], projects: [project()],
  }));
  assert.throws(() => saveTask(source, task({ dealId: 'deal-1', clientId: 'client-2' })), /client linked to its opportunity/);
  assert.throws(() => saveTask(source, task({ dealId: 'deal-1' })), /client linked to its opportunity/);
  assert.throws(() => saveTask(source, task({ projectId: 'project-1', clientId: 'client-1' })), /linked to its project/);
  assert.doesNotThrow(() => saveTask(source, task({ dealId: 'deal-1', clientId: 'client-1' })));
  assert.doesNotThrow(() => saveTask(source, task({ projectId: 'project-1' })));
});

test('an explicit manual project client atomically links a clean old opportunity without changing consent', () => {
  const original = deal({
    clientId: '', stage: 'Enquiry', emailOptIn: false, proof: 'Original evidence',
    consentDate: '2026-01-01', outcome: 'Replied', custom: { preserve: true },
  });
  const source = freeze(workspace({
    deals: [original, deal({ id: 'unrelated' })], clients: [client()],
    stops: [{ email: original.email, reason: 'Unsubscribed' }], customRoot: 'retain',
  }));
  const before = structuredClone(source);
  const result = saveProject(source, project({ clientId: 'client-1', dealId: 'deal-1' }));
  assert.deepEqual(result.deals[0], { ...original, clientId: 'client-1' });
  assert.equal(result.deals[1], source.deals[1]);
  assert.equal(result.stops, source.stops);
  assert.equal(result.customRoot, 'retain');
  assert.equal(result.projects[0].clientId, result.deals[0].clientId);
  assert.equal(result.activity.filter(item => item.text.startsWith('Linked opportunity to client')).length, 1);
  assert.deepEqual(saveProject(result, result.projects[0]), result);
  assert.deepEqual(source, before);
});

test('an explicit standalone task client atomically links a clean old opportunity', () => {
  const original = deal({ clientId: '', emailOptIn: false, proof: '', outcome: 'Unsubscribed' });
  const source = freeze(workspace({
    deals: [original], clients: [client()], stops: [{ email: original.email, reason: 'Unsubscribed' }],
  }));
  const before = structuredClone(source);
  assert.throws(() => saveTask(source, task({
    clientId: 'client-1', dealId: 'deal-1', due: '2026-02-30',
  })), /due date/);
  assert.deepEqual(source, before);
  const result = saveTask(source, task({ clientId: 'client-1', dealId: 'deal-1' }));
  assert.deepEqual(result.deals[0], { ...original, clientId: 'client-1' });
  assert.equal(result.workTasks[0].clientId, result.deals[0].clientId);
  assert.equal(result.stops, source.stops);
  assert.equal(result.projects.length, 0);
  assert.equal(result.activity.filter(item => item.text.startsWith('Linked opportunity to client')).length, 1);
  assert.equal(setTaskStatus(result, 'task-1', 'Done').workTasks[0].status, 'Done');
  assert.deepEqual(source, before);
});

test('atomic opportunity linking checks the pending record instead of its old ownership', () => {
  const base = {
    deals: [deal({ clientId: '' })],
    clients: [client(), client({ id: 'client-2', company: 'Other business' })],
  };
  const projectSource = freeze(workspace({
    ...base, projects: [project({ clientId: 'client-2', dealId: 'deal-1' })],
  }));
  const projectResult = saveProject(projectSource, { id: 'project-1', clientId: 'client-1' });
  assert.equal(projectResult.deals[0].clientId, 'client-1');
  assert.equal(projectResult.projects[0].clientId, 'client-1');
  assert.equal(projectSource.projects[0].clientId, 'client-2');
  const taskSource = freeze(workspace({
    ...base, workTasks: [task({ clientId: 'client-2', dealId: 'deal-1' })],
  }));
  const taskResult = saveTask(taskSource, { id: 'task-1', clientId: 'client-1' });
  assert.equal(taskResult.deals[0].clientId, 'client-1');
  assert.equal(taskResult.workTasks[0].clientId, 'client-1');
  assert.equal(taskSource.workTasks[0].clientId, 'client-2');
});

test('atomic opportunity linking rejects conflicting siblings and preserves matching siblings unchanged', () => {
  for (const conflictingClient of ['', 'client-2']) {
    for (const collection of ['projects', 'workTasks']) {
      const sibling = collection === 'projects'
        ? project({ id: 'sibling', clientId: conflictingClient, dealId: 'deal-1' })
        : task({ id: 'sibling', clientId: conflictingClient, dealId: 'deal-1' });
      const source = freeze(workspace({
        deals: [deal({ clientId: '' })],
        clients: [client(), client({ id: 'client-2', company: 'Other business' })],
        [collection]: [sibling],
      }));
      const before = structuredClone(source);
      assert.throws(() => saveProject(source, project({
        clientId: 'client-1', dealId: 'deal-1',
      })), /other projects or tasks/);
      assert.throws(() => saveTask(source, task({
        clientId: 'client-1', dealId: 'deal-1',
      })), /other projects or tasks/);
      assert.deepEqual(source, before);
    }
  }
  const matching = project({ id: 'matching', clientId: 'client-1', dealId: 'deal-1', notes: 'Preserve sibling' });
  const source = freeze(workspace({
    deals: [deal({ clientId: '' })], clients: [client()], projects: [matching],
  }));
  const result = saveTask(source, task({ clientId: 'client-1', dealId: 'deal-1' }));
  assert.equal(result.deals[0].clientId, 'client-1');
  assert.equal(result.projects, source.projects);
  assert.equal(result.projects[0], matching);
});

test('won conversion creates a private project while preserving consent, stops and legacy client-sharing fields', () => {
  const original = deal({
    proof: 'Existing evidence', consentFor: 'owner@example.com', consentDate: '2026-01-01',
    emailOptIn: false, outcome: 'Replied', quote: quote({ focus: 'Demo hire desk', scope: 'Agreed scope' }),
    tasks: [{ name: 'Import stock', done: true, shared: true }, { name: 'Private migration check', done: false, shared: false }],
    resources: [{ name: 'Client preview', url: 'https://example.com/preview' }, { name: 'Unsafe', url: 'http://example.com' }],
  });
  const source = freeze({ deals: [original], stops: [{ email: original.email, reason: 'Unsubscribed' }], custom: 42 });
  const result = startProject(source, original.id);
  assert.equal(result.clients.length, 1);
  assert.equal(result.projects.length, 1);
  assert.equal(result.projects[0].title, 'Demo hire desk');
  assert.equal(result.projects[0].brief, 'Agreed scope');
  assert.equal(result.projects[0].status, 'Planned');
  assert.equal(result.projects[0].startDate, '');
  assert.deepEqual(result.projects[0].milestones.map(m => [m.title, m.done]), [['Import stock', true], ['Private migration check', false]]);
  assert.equal(result.projects[0].milestones.some(m => 'shared' in m), false);
  assert.equal(result.projects[0].links.length, 1);
  const { clientId, ...preserved } = result.deals[0];
  assert.ok(clientId);
  assert.deepEqual(preserved, original);
  assert.equal(result.stops, source.stops);
  assert.equal(result.custom, 42);
  assert.equal(result.activity.filter(item => item.text.startsWith('Linked opportunity to client')).length, 1);
  assert.equal(Object.hasOwn(source.deals[0], 'clientId'), false);
  assert.equal(startProject(result, original.id), result);
});

test('project conversion reuses only an unambiguous matching client and never assumes consent', () => {
  const matching = client({ id: 'matching' });
  const unrelated = client({ id: 'unrelated', company: 'A different business' });
  const source = workspace({ deals: [deal()], clients: [matching, unrelated] });
  const result = startProject(source, 'deal-1');
  assert.equal(result.clients.length, 2);
  assert.equal(result.projects[0].clientId, 'matching');
  assert.equal(result.deals[0].emailOptIn, undefined);
  const other = startProject(workspace({ deals: [deal()], clients: [unrelated] }), 'deal-1');
  assert.equal(other.clients.length, 2);
  assert.notEqual(other.projects[0].clientId, 'unrelated');
  assert.throws(() => startProject(workspace({
    deals: [deal()], clients: [matching, client({ id: 'duplicate' })],
  }), 'deal-1'), /Several clients match/);
});

test('automatic conversion requires won work, but explicit project planning may link an enquiry', () => {
  const source = workspace({ deals: [deal({ stage: 'Enquiry' })] });
  assert.throws(() => startProject(source, 'deal-1'), /Mark the opportunity won/);
  assert.throws(() => startProject(source, 'missing'), /no longer available/);
  assert.doesNotThrow(() => saveProject(source, project({ dealId: 'deal-1' })));
  const delivered = startProject(workspace({ deals: [deal({ stage: 'Delivered' })] }), 'deal-1');
  assert.equal(delivered.projects[0].status, 'Complete');
  assert.equal(delivered.projects[0].next, '');
  assert.throws(() => startProject(workspace({
    deals: [deal({ clientId: 'missing' })],
  }), 'deal-1'), /existing client/);
});

test('tasks inherit project links and track completion without rewriting legacy delivery tasks', () => {
  const source = freeze(workspace({
    clients: [client(), client({ id: 'client-2', company: 'Other business' })],
    deals: [deal({ clientId: 'client-1', tasks: [{ name: 'Client-visible item', done: false }] })],
    projects: [project({ clientId: 'client-1', dealId: 'deal-1' })],
  }));
  const saved = saveTask(source, task({ projectId: 'project-1', due: '2026-12-14', custom: 'keep' }));
  assert.equal(saved.workTasks[0].clientId, 'client-1');
  assert.equal(saved.workTasks[0].dealId, 'deal-1');
  assert.equal(saved.deals, source.deals);
  const done = setTaskStatus(saved, 'task-1', 'Done');
  assert.ok(done.workTasks[0].completedAt);
  assert.equal(done.workTasks[0].custom, 'keep');
  assert.equal(done.workTasks[0].createdAt, saved.workTasks[0].createdAt);
  assert.equal(setTaskStatus(done, 'task-1', 'Done'), done);
  const reopened = setTaskStatus(done, 'task-1', 'In progress');
  assert.equal(reopened.workTasks[0].completedAt, '');
  assert.throws(() => saveTask(source, task({ projectId: 'project-1', clientId: 'client-2' })), /linked to its project/);
  assert.throws(() => saveTask(source, task({ projectId: 'missing' })), /unavailable/);
  assert.throws(() => saveTask(source, task({ due: '2026-04-31' })), /due date/);
  assert.throws(() => setTaskStatus(saved, 'missing', 'Done'), /no longer available/);
});

test('expenses use exact cents, permit genuine prepayments and reject future payment claims', () => {
  const original = expense({ date: '2099-03-01', paidDate: today(), custom: 'keep' });
  const saved = saveExpense(freeze(empty()), original);
  assert.equal(saved.expenses[0].amountCents, 1025);
  assert.equal(saved.expenses[0].date, '2099-03-01');
  assert.equal(saved.expenses[0].custom, 'keep');
  const unpaid = saveExpense(saved, { ...saved.expenses[0], status: 'Unpaid', paidDate: '2099-03-01' });
  assert.equal(unpaid.expenses[0].paidDate, '');
  assert.equal(unpaid.expenses[0].createdAt, saved.expenses[0].createdAt);
  for (const amount of ['0', '-1', '1.001', '1e3', 'NaN', '100000000.00']) {
    assert.throws(() => saveExpense(empty(), expense({ amount })));
  }
  assert.throws(() => saveExpense(empty(), expense({ paidDate: '2099-01-01' })), /no later than today/);
  assert.throws(() => saveExpense(empty(), expense({ date: '2026-02-30' })), /expense date/);
  assert.throws(() => saveExpense(empty(), expense({ projectId: 'missing' })), /unavailable/);
  assert.equal(newExpense({ amountCents: 101 }).amount, '1.01');
  assert.throws(() => newExpense(null), /new record details/);
});

test('invoice status uses receipt dates and an unpaid due-today invoice is not overdue', () => {
  const source = freeze(workspace({ deals: [deal({ invoices: [
    invoice({ id: 'partial', number: 'PARTIAL', payments: [
      { date: '2026-12-01', cents: 25000 }, { date: '2026-12-15', cents: 25000 },
    ] }),
    invoice({ id: 'late', number: 'LATE', dueDate: '2026-12-13' }),
    invoice({ id: 'paid', number: 'PAID', dueDate: '2026-12-13', payments: [{ date: '2026-12-12', cents: 100000 }] }),
  ] })] }));
  const rows = invoiceRows(source, '2026-12-14');
  const byNumber = Object.fromEntries(rows.map(row => [row.number, row]));
  assert.equal(byNumber.PARTIAL.status, 'Part paid');
  assert.equal(byNumber.PARTIAL.paidCents, 25000);
  assert.equal(byNumber.PARTIAL.balanceCents, 75000);
  assert.equal(byNumber.PARTIAL.overdue, false);
  assert.equal(byNumber.LATE.status, 'Overdue');
  assert.equal(byNumber.PAID.status, 'Paid');
  assert.equal(byNumber.PAID.overdue, false);
  assert.deepEqual(byNumber.PARTIAL.target, { section: 'pipeline', id: 'deal-1', tab: 'Quote & invoice' });
  assert.equal(invoiceRows(source, '2026-12-15').find(row => row.number === 'PARTIAL').paidCents, 50000);
});

test('malformed invoice entries are review items and never inflate cash receipts', () => {
  const bad = [
    invoice({ totalCents: -1 }),
    invoice({ totalCents: 1.2 }),
    invoice({ dueDate: '2026-02-30' }),
    invoice({ payments: [{ date: '2026-12-01', cents: 100001 }] }),
    invoice({ payments: [{ date: '2026-10-31', cents: 500 }] }),
    invoice({ payments: [{ date: '2026-12-01', cents: -500 }] }),
    invoice({ payments: {} }),
  ].map((value, index) => ({ ...value, id: 'bad-' + index }));
  const data = workspace({ deals: [deal({ invoices: bad })] });
  assert.equal(invoiceRows(data, '2026-12-14').every(row => row.status === 'Needs review'), true);
  assert.equal(dashboard(data, '2026-12-14').reviewCount, bad.length);
  assert.equal(dashboard(data, '2026-12-14').totalReceivedCents, 0);
  assert.equal(cashflow(data, '2026-12-14', 1)[0].receiptsCents, 0);
});

test('quote expiry preserves accepted status and unfinished drafts remain drafts', () => {
  const data = workspace({ deals: [
    deal({ id: 'expired', quote: quote({ status: 'issued', expires: '2026-12-13' }) }),
    deal({ id: 'valid', quote: quote({ status: 'issued', expires: '2026-12-14' }) }),
    deal({ id: 'accepted', quote: quote({ expires: '2026-12-01' }) }),
    deal({ id: 'draft', quote: quote({ status: 'draft', tax: '', expires: '' }) }),
    deal({ id: 'invalid', quote: quote({ status: 'issued', expires: '2026-02-30' }) }),
  ] });
  const rows = Object.fromEntries(quoteRows(data, '2026-12-14').map(row => [row.dealId, row]));
  assert.equal(rows.expired.status, 'Expired');
  assert.equal(rows.valid.status, 'Issued');
  assert.equal(rows.accepted.status, 'Accepted');
  assert.equal(rows.draft.status, 'Draft');
  assert.equal(rows.draft.totalCents, null);
  assert.equal(rows.invalid.status, 'Needs review');
  assert.equal(rows.valid.totalCents, 100000);
  assert.equal(dashboard(data, '2026-12-14').openQuoteCents, 100000);
  assert.equal(dashboard(data, '2026-12-14').totalReceivedCents, 0);
});

test('issued and accepted quote ledgers reject every invalid line instead of trusting a partial total', () => {
  const valid = { id: 'valid', qty: '1', rate: '100.00' };
  const invalidLines = [
    { id: 'other', qty: '1', rate: 'bad' },
    { id: 'other', qty: 'bad', rate: '100.00' },
    { id: 'other', qty: '0', rate: '100.00' },
    { id: 'other', qty: '1', rate: '0' },
    { id: 'other', qty: '-1', rate: '100.00' },
    { id: 'other', qty: '1', rate: '-100.00' },
    { id: 'other', qty: '1.001', rate: '100.00' },
    { id: 'other', qty: '99999999.99', rate: '99999999.99' },
    { id: 'other', qty: '0.01', rate: '0.01' },
    { id: 'other', qty: [1], rate: '100.00' },
    { id: 'other', qty: '1', rate: ['100.00'] },
    { id: 'valid', qty: '1', rate: '100.00' },
    { id: ' valid ', qty: '1', rate: '100.00' },
    { id: '', qty: '1', rate: '100.00' },
    { id: ' ', qty: '1', rate: '100.00' },
    { qty: '1', rate: '100.00' },
    null,
  ];
  for (const status of ['issued', 'accepted']) {
    for (const invalid of invalidLines) {
      const data = workspace({ deals: [deal({
        quote: quote({ status, lines: [valid, invalid] }),
      })] });
      const row = quoteRows(data, '2026-12-14')[0];
      assert.equal(row.status, 'Needs review', status + ' ' + JSON.stringify(invalid));
      assert.equal(row.totalCents, null);
      const stats = dashboard(data, '2026-12-14');
      assert.equal(stats.openQuoteCents, 0);
      assert.equal(stats.stages.reduce((sum, stage) => sum + stage.valueCents, 0), 0);
      assert.equal(stats.reviewCount, 1);
    }
  }
  const fractional = quoteRows(workspace({ deals: [deal({
    quote: quote({ lines: [{ id: 'fraction', qty: '1.25', rate: '12.34' }] }),
  })] }), '2026-12-14')[0];
  assert.equal(fractional.status, 'Accepted');
  assert.equal(fractional.totalCents, 1543);
});

test('incomplete draft quote values stay editable without displaying a misleading partial ledger total', () => {
  const data = workspace({ deals: [deal({
    quote: quote({ status: 'draft', lines: [
      { id: 'valid', qty: '1', rate: '100' }, { id: 'unfinished', qty: '1', rate: '' },
    ] }),
  })] });
  const row = quoteRows(data, '2026-12-14')[0];
  assert.equal(row.status, 'Draft');
  assert.equal(row.totalCents, null);
  assert.equal(moneyCents(row.totalCents), '—');
  assert.equal(dashboard(data, '2026-12-14').openQuoteCents, 0);
  assert.equal(data.deals[0].quote.lines[1].rate, '');
});

test('cashflow counts actual payment dates and paid expense dates, never accepted quote totals', () => {
  const data = freeze(workspace({
    deals: [deal({
      quote: quote(), invoices: [invoice({ payments: [
        { date: '2026-11-30', cents: 10000 }, { date: '2026-12-01', cents: 20000 },
        { date: '2026-12-15', cents: 30000 },
      ] })],
    })],
    expenses: [
      expense({ id: 'nov', amountCents: 1000, date: '2026-12-01', paidDate: '2026-11-30' }),
      expense({ id: 'dec', amountCents: 5000, date: '2026-11-01', paidDate: '2026-12-02' }),
      expense({ id: 'unpaid', amountCents: 9000, status: 'Unpaid', paidDate: '' }),
      expense({ id: 'future', amountCents: 7000, paidDate: '2026-12-15' }),
    ],
  }));
  const flow = cashflow(data, '2026-12-14', 2);
  assert.deepEqual(flow.map(row => [row.month, row.receiptsCents, row.expensesCents, row.netCents]), [
    ['2026-11', 10000, 1000, 9000], ['2026-12', 20000, 5000, 15000],
  ]);
  assert.equal(flow.every(row => row.receiptsCents === row.receivedCents), true);
  assert.deepEqual(cashflow(empty(), '2027-01-01', 2).map(row => row.month), ['2026-12', '2027-01']);
  assert.equal(cashflow(data, '2026-12-14', 100).length, 24);
  assert.throws(() => cashflow(data, '2026-02-30'), /valid calendar date/);
});

test('dashboard separates delivery, receivables, live quotes, recorded support and actual cash', () => {
  const data = workspace({
    deals: [
      deal({ id: 'won', monthly: '120.50', quote: quote(), invoices: [
        invoice({ dueDate: '2026-12-13', payments: [{ date: '2026-12-01', cents: 25000 }] }),
      ], events: [{ date: '2026-12-13', text: 'Scope approved' }] }),
      deal({ id: 'proposal', stage: 'Proposal', quote: quote({ status: 'issued' }) }),
      deal({ id: 'lost', stage: 'Lost', monthly: '900', quote: quote({ status: 'issued' }) }),
      deal({ id: 'delivered', stage: 'Delivered', monthly: '20.00' }),
    ],
    clients: [client(), client({ id: 'past', status: 'Past' })],
    projects: [project(), project({ id: 'done', status: 'Complete' }), project({ id: 'held', status: 'On hold' })],
    workTasks: [task({ due: '2026-12-13' }), task({ id: 'finished', due: '2026-12-13', status: 'Done' })],
    expenses: [expense({ amountCents: 5250, paidDate: '2026-12-02' })],
  });
  const stats = dashboard(data, '2026-12-14');
  assert.equal(stats.clientCount, 2);
  assert.equal(stats.activeClientCount, 1);
  assert.equal(stats.activeProjectCount, 1);
  assert.equal(stats.openTaskCount, 1);
  assert.equal(stats.overdueTaskCount, 1);
  assert.equal(stats.invoiceOutstandingCents, 75000);
  assert.equal(stats.overdueInvoiceCents, 75000);
  assert.equal(stats.monthReceivedCents, 25000);
  assert.equal(stats.monthExpensesCents, 5250);
  assert.equal(stats.monthNetCents, 19750);
  assert.equal(stats.openQuoteCents, 100000);
  assert.equal(stats.openQuoteCount, 1);
  assert.equal(stats.recurringCents, 14050);
  assert.equal(stats.stageCounts.Won, 1);
  assert.equal(stats.recentActivity[0].text, 'Demo AV · Scope approved');
});

test('agenda includes real owner-confirmed work and outstanding debt while omitting closed follow-ups', () => {
  const data = workspace({
    deals: [
      deal({ id: 'call', stage: 'Discovery', appointment: '2026-12-14T09:30', next: 'Confirm scope', due: '2026-12-13' }),
      deal({ id: 'held', appointment: '2026-12-14T10:00', held: true }),
      deal({ id: 'past', appointment: '2026-12-13T11:00' }),
      deal({ id: 'lost', stage: 'Lost', appointment: '2026-12-14T12:00', due: '2026-12-13', invoices: [
        invoice({ dueDate: '2026-12-13' }),
      ] }),
      deal({ id: 'stopped', stage: 'Discovery', due: '2026-12-13', outcome: 'Unsubscribed' }),
      deal({ id: 'delivered', stage: 'Delivered', due: '2026-12-13' }),
    ],
    projects: [
      project({ dueDate: '2026-12-15', milestones: [
        { id: 'due', title: 'Scope', due: '2026-12-14', done: false },
        { id: 'done', title: 'Finished', due: '2026-12-13', done: true },
      ] }),
      project({ id: 'complete', status: 'Complete', dueDate: '2026-12-13' }),
      project({ id: 'paused', status: 'On hold', dueDate: '2026-12-13' }),
    ],
    workTasks: [
      task({ due: '2026-12-12', priority: 'High' }),
      task({ id: 'finished', due: '2026-12-13', status: 'Done' }),
      task({ id: 'far', due: '2027-01-31' }),
    ],
  });
  const rows = agendaItems(data, '2026-12-14', 2);
  const ids = rows.map(row => row.id);
  for (const id of ['task:task-1', 'follow-up:call', 'consultation:call', 'project:project-1', 'milestone:project-1:due', 'invoice:lost:invoice-1']) {
    assert.ok(ids.includes(id), id);
  }
  for (const id of ['consultation:held', 'consultation:past', 'consultation:lost', 'follow-up:lost', 'follow-up:stopped', 'follow-up:delivered', 'project:complete', 'project:paused', 'task:finished', 'task:far', 'milestone:project-1:done']) {
    assert.equal(ids.includes(id), false, id);
  }
  const appointment = rows.find(row => row.id === 'consultation:call');
  assert.equal(appointment.time, '09:30');
  assert.equal(appointment.overdue, false);
  assert.match(appointment.detail, /Brisbane time/);
  assert.equal(rows.find(row => row.id === 'task:task-1').overdue, true);
  assert.ok(rows.find(row => row.type === 'Invoice').amountCents > 0);
  assert.equal(agendaItems(data, '2026-12-14', 0).some(row => row.date > '2026-12-14'), false);
});

test('activity is immutable, bounded and records only explicit supplied actions', () => {
  const source = freeze(workspace({ activity: Array.from({ length: 200 }, (_, i) => ({ id: 'old-' + i, text: 'Previous action' })) }));
  assert.equal(withActivity(source, '  '), source);
  const result = withActivity(source, ' Saved changes ', { section: 'projects', id: 'p1', arbitrary: 'discard' });
  assert.equal(result.activity.length, 200);
  assert.equal(result.activity[0].text, 'Saved changes');
  assert.deepEqual(result.activity[0].target, { section: 'projects', id: 'p1' });
  assert.equal(source.activity[0].id, 'old-0');
  assert.equal(withActivity(source, 'x'.repeat(600)).activity[0].text.length, 500);
});

test('CSV quotes text and neutralises formula injection including disguised leading whitespace', () => {
  const result = exportCsv(['Name', '=HEADER'], [
    ['A, B', 'He said "yes"'],
    ['=1+1', ' +SUM(A1:A2)'],
    ['\t@evil', '\n=IMPORT("x")'],
    ['\uFEFF-1', '-25'],
    ['Normal', 123],
  ]);
  assert.ok(result.startsWith('\uFEFF"Name","\'=HEADER"\r\n'));
  assert.ok(result.includes('"A, B","He said ""yes"""'));
  assert.ok(result.includes('"\'=1+1","\' +SUM(A1:A2)"'));
  assert.ok(result.includes('"\'\t@evil"'));
  assert.ok(result.includes('"\'\n=IMPORT(""x"")"'));
  assert.ok(result.includes('"\'\uFEFF-1","\'-25"'));
  assert.ok(result.includes('"Normal","123"'));
  assert.ok(result.endsWith('\r\n'));
});

test('operational links reject executable, credentialed and malformed URLs', () => {
  for (const value of [
    'javascript:alert(1)', 'data:text/html,hello', 'http://example.com', 'https://u:p@example.com',
    'https:example.com', 'https://example.com/\npath', '\thttps://example.com',
    'https://example.com/a b', 'https:\\example.com', '', null, {},
  ]) assert.equal(safeLink(value), '', String(value));
  assert.equal(safeLink('https://example.com/preview?version=2#summary'), 'https://example.com/preview?version=2#summary');
  assert.equal(safeLink(' https://example.com '), 'https://example.com/');
});

test('date and money display respect Brisbane day boundaries and never invent invalid totals', () => {
  assert.equal(dateLabel('2026-12-14T15:00:00Z'), dateLabel('2026-12-15'));
  assert.equal(dateLabel('2026-12-14T13:00:00Z'), dateLabel('2026-12-14'));
  for (const value of ['', null, '2026-02-30', '2026-02-30T12:00:00Z', 'tomorrow']) assert.equal(dateLabel(value), 'No date');
  assert.equal(moneyCents(1025), '$10.25');
  assert.equal(moneyCents(-1025), '-$10.25');
  assert.equal(moneyCents(null), '—');
  assert.equal(moneyCents(1.5), '—');
});
