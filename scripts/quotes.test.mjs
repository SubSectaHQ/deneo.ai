import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptQuote, addPayment, cents, clientQuote, estimate, finance, invoiceFor, issues, lineCents,
  newLine, newQuote, quoteTotals, received, today, unbilled, validABN } from '../src/desk/quotes.js';

const sample = () => ({
  ...newQuote({name:'Example Buyer',email:'buyer@example.invalid'}), status:'issued',
  legalName:'Test only',abn:'51 824 753 556',tax:'standard',verified:true,
  focus:'Project', scope:'Build',exclusions:'Licences',milestones:'Two weeks',changes:'By agreement',
  acceptance:'Written',terms:'Pay in 7 days',expires:today(),
  lines:[{...newLine(),description:'Deposit',rate:'100.05'}, {...newLine(),description:'Delivery',qty:'2.5',rate:'10.50'}],
});
const approved=()=>acceptQuote(sample(),today(),'Signed copy on file');
const invoice=(q,prior=[],ids=[q.lines[0].id],overrides={}) => invoiceFor(q,prior,{ids,issueDate:today(),dueDate:today(),method:'Approved transfer',...overrides});

test('new project starts with no financial assumptions or sales',()=>{
  const q=newQuote({});
  assert.equal(q.tax,'');
  assert.equal(q.lines[0].rate,'');
  assert.equal(quoteTotals(q).totalCents,null);
  assert.equal(estimate(q.cost),null);
  assert.deepEqual(finance({quote:q}),{quoted:0, paid:0, invoiced:0, outstanding:0});
  assert.equal(finance({quote:{...sample(),status:'draft'}}).quoted,0);
});
test('check ABN format, GST status, supplier attestation and scope before issue',()=>{
  assert.ok(validABN('51 824 753 556')); // ABR example, never a suggested supplier.
  assert.equal(validABN('51 824 753 557'),false);
  assert.deepEqual(issues(sample()),[]);
  for (const override of [{tax:''},{tax:'invalid'},{verified:false},{legalName:''},{buyer:''},{lines:[]},
    {abn:''},{acceptance:''},{issueDate:'2026-02-30'},{expires:'2000-01-01'}]) {
    assert.ok(issues({...sample(), ...override}).length>0);
  }
});
test('decimal input and per-item GST rounding are stable across milestones',()=>{
  assert.equal(cents('0.01'),1);
  for (const s of ['1e2','-1','0.001','1,000','Infinity','','10.2px']) assert.equal(cents(s),null);
  assert.equal(lineCents({qty:'1.5',rate:'10.01'}),1502);
  assert.deepEqual(quoteTotals(sample()),{subtotalCents:12630,gstCents:1264,totalCents:13894});
  assert.deepEqual(quoteTotals({...sample(),tax:'none'}),{subtotalCents:12630,gstCents:0,totalCents:12630});
});
test('no private data leaks through public quote or invoice snapshots',()=>{
  const q=approved();
  q.cost={hours:'10',rate:'60',risk:'20',extras:'10',memo:'PRIVATE'};
  assert.equal(estimate(q.cost),73200);
  q.notes='PRIVATE'; q.evidence='PRIVATE'; q.lines[0].vendor='PRIVATE';
  for(const doc of [clientQuote(q),invoice(q)]) {
    assert.ok(!JSON.stringify(doc).includes('PRIVATE'));
    assert.equal(doc.cost,undefined);
  }
});
test('missing approval, invalid dates, blank payment instructions and double billing blocked',()=>{
  const q=approved();
  assert.throws(()=>acceptQuote(sample(),today(),''));
  assert.throws(()=>acceptQuote(sample(),'2099-01-01','Email'));
  assert.throws(()=>invoice(sample()));
  assert.throws(()=>invoice(q,[],[]));
  assert.throws(()=>invoice(q,[],undefined,{dueDate:'2000-01-01'}));
  assert.throws(()=>invoice(q,[],undefined,{method:''}));
  const a=invoice(q);
  assert.throws(()=>invoice(q,[a]));
  const b=invoice(q,[a],[q.lines[1].id]);
  assert.equal(unbilled(q,[a,b]).length,0);
  assert.equal(a.totalCents+b.totalCents,quoteTotals(q).totalCents);
  q.lines[0].rate='999';
  assert.equal(a.lines[0].rate,'100.05');
});
test('payment references deduplicate and partial payments reduce the actual balance',()=>{
  const q=approved(),bill=invoice(q);
  const partial=addPayment(bill,'20',today(),'Receipt 1');
  assert.equal(received(bill),0);
  assert.throws(()=>addPayment(partial,'20',today(),'receipt 1 '));
  assert.throws(()=>addPayment(partial,'0',today(),'Receipt 2'));
  assert.throws(()=>addPayment(partial,'100',today(),'Receipt 2'));
  assert.equal(finance({quote:q,invoices:[partial]}).outstanding,90.06);
  const full=addPayment(partial,'90.06',today(),'Receipt 2');
  assert.deepEqual(finance({quote:q,invoices:[full]}),{quoted:138.94,invoiced:110.06,paid:110.06,outstanding:0});
});
