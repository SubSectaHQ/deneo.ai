// Money enters as decimal strings. All accounting and snapshots use integer cents.
// This builder handles standard Australian taxable services or an unregistered
// supplier. Mixed, overseas and GST-free sales belong in accounting software.
export const today = () => new Date(Date.now() + 10 * 3600000).toISOString().slice(0, 10);
const text = s => typeof s === 'string' && s.trim().length > 0;
const dateOK = s => /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const ref = kind => kind + '-' + crypto.randomUUID().replaceAll('-', '').slice(0,12).toUpperCase();
export const newLine = () => ({id:ref('L'), description:'', qty:'1', rate:''});
export const newQuote = deal => ({
  number:ref('Q'), status:'draft', issueDate:today(), expires:'', tax:'', verified:false,
  legalName:'', abn:'', buyer:deal.organisation || deal.name || '', email:deal.email || '',
  focus:'', scope:'', exclusions:'', milestones:'', terms:'', changes:'', acceptance:'',
  lines:[newLine()], cost:{hours:'', rate:'', extras:'', risk:''},
});

export function validABN(input) {
  const digits = String(input).replace(/\s/g,'');
  return /^[1-9]\d{10}$/.test(digits) &&
    [10,1,3,5,7,9,11,13,15,17,19].reduce((n,w,i)=> n + w*Number(digits[i]), -10)%89 === 0;
}

export function cents(value) {
  const raw = String(value);
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(raw)) return null;
  const [whole, fraction=''] = raw.split('.');
  return Number(whole)*100 + Number(fraction.padEnd(2,'0'));
}

export function lineCents(line) {
  const qty = cents(line.qty);
  const rate = cents(line.rate);
  const product = qty * rate;
  if (!qty || !rate || !Number.isSafeInteger(product)) return 0;
  return Math.round(product / 100);
}

export function estimate(cost) {
  const labour = lineCents({qty:cost.hours, rate:cost.rate});
  const extras = cents(cost.extras || '0');
  const risk = cents(cost.risk || '0');
  if (!labour || extras == null || risk == null || risk > 10000) return null;
  return Math.round((labour + extras)*(1 + risk/10000));
}

export function quoteTotals(quote) {
  const amounts = (quote?.lines || []).map(lineCents);
  const subtotalCents = amounts.reduce((sum,n)=>sum+n,0);
  // Calculate GST per supply so splitting milestones across invoices is stable.
  const gstCents = quote?.tax === 'standard' ? amounts.reduce((sum,n)=>sum+Math.round(n/10),0)
    : quote?.tax === 'none' ? 0 : null;
  return {subtotalCents, gstCents, totalCents:gstCents == null ? null : subtotalCents + gstCents};
}

export function issues(q) {
  const errors = [];
  if (!text(q.legalName) || !validABN(q.abn) || !q.verified) errors.push('Confirm the legal name, ABN and GST status.');
  if (!['standard','none'].includes(q.tax)) errors.push('Select how GST applies.');
  if (!text(q.buyer) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email)) errors.push('Enter the buyer’s name and email.');
  if (!text(q.number) || !dateOK(q.issueDate) || !dateOK(q.expires) || q.expires < q.issueDate) errors.push('Check the reference and validity dates.');
  if (!['focus','scope','exclusions','milestones','terms','changes','acceptance'].every(key=>text(q[key])))
    errors.push('Complete the scope and all terms.');
  if (!q.lines.length || q.lines.some(l=>!text(l.description) || !lineCents(l) || !l.id) || new Set(q.lines.map(l=>l.id)).size !== q.lines.length)
    errors.push('Describe every item and enter positive amounts with up to two decimal places.');
  return errors;
}

// Allow-list every field, including nested lines. Never expose the cost worksheet,
// CRM notes, contact history, original brief or evidence of acceptance on a PDF.
export function clientQuote(q) {
  const {number,issueDate,expires,tax,legalName,abn,buyer,email,focus,scope,exclusions,milestones,terms,changes,acceptance} = q;
  return {number,issueDate,expires,tax,legalName,abn,buyer,email,focus,scope,exclusions,milestones,terms,changes,acceptance,
    lines:q.lines.map(({description,qty,rate,id})=>({description,qty,rate,id})), ...quoteTotals(q)};
}

export function acceptQuote(q, date, evidence) {
  if (q.status !== 'issued' || issues(q).length || !dateOK(date) || date < q.issueDate || date > q.expires || date > today() || !text(evidence))
    throw Error('Enter the client’s written approval reference and a date within the quote period, no later than today.');
  return {...q, status:'accepted', acceptedOn:date, evidence:evidence.trim()};
}

export function unbilled(q, invoices) {
  const taken = new Set(invoices.flatMap(i=>i.lines.map(l=>l.id)));
  return q.lines.filter(line=>!taken.has(line.id));
}

export function invoiceFor(q, invoices, {ids, issueDate, dueDate, method}) {
  if (issues(q).length || q.status !== 'accepted' || !text(q.evidence) || !dateOK(q.acceptedOn)) throw Error('Confirm written acceptance first.');
  if (!dateOK(issueDate) || !dateOK(dueDate) || issueDate < q.acceptedOn || issueDate > today() || dueDate < issueDate)
    throw Error('Issue from the approval date through today and set a due date on or after issue.');
  if (!text(method)) throw Error('Enter payment instructions.');
  const lines = unbilled(q,invoices).filter(l=>ids.includes(l.id));
  if (!lines.length || lines.length !== ids.length) throw Error('Select only unbilled items.');
  const {tax,legalName,abn,buyer,email,focus,lines:items,subtotalCents,gstCents,totalCents} = clientQuote({...q,lines});
  const id = crypto.randomUUID();
  return {id, number:ref('INV'), quoteNumber:q.number, tax,legalName,abn,buyer,email,focus,
    issueDate,dueDate,method,lines:items,subtotalCents,gstCents,totalCents,payments:[]};
}

export const received = invoice => invoice.payments.reduce((n,p)=>n+p.cents,0);
export function addPayment(invoice, amount, date, reference) {
  const value = cents(amount);
  if (!value || value > invoice.totalCents-received(invoice)) throw Error('Enter a positive payment within the remaining balance.');
  if (!dateOK(date) || date < invoice.issueDate || date > today()) throw Error('Check when payment was received.');
  const key = reference.trim();
  if (!key || invoice.payments.some(p=>p.reference.toLowerCase() === key.toLowerCase())) throw Error('Use a unique bank or receipt reference.');
  return {...invoice,payments:[...invoice.payments,{date,cents:value,reference:key}]};
}

// The parent dashboard displays AUD, not fractional units. Ignore unissued drafts.
export function finance(deal) {
  const invoices = deal.invoices || [];
  const paid = invoices.reduce((sum,i)=>sum+received(i),0);
  const invoiced = invoices.reduce((sum,i)=>sum+i.totalCents,0);
  const quoted = ['issued','accepted'].includes(deal.quote?.status) ? quoteTotals(deal.quote).totalCents : 0;
  return {quoted:quoted/100, invoiced:invoiced/100, paid:paid/100, outstanding:(invoiced-paid)/100};
}
