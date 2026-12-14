import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { acceptQuote, addPayment, clientQuote, estimate, invoiceFor, issues, lineCents,
  newLine, newQuote, quoteTotals, received, today, unbilled } from './quotes.js';
import './quotes.css';

const money = n => n == null ? 'Pending' : (n/100).toLocaleString('en-AU',{style:'currency',currency:'AUD'});
const date = s => s ? s.split('-').reverse().join('/') : 'To confirm';
const services = ['Website & enquiries','Mobile app','Business software','Workflow automation',
  'SMS & email workflows','Custom AI integration','Discovery & planning','Ongoing support','Custom project'];
const parts = {
  scope:'Scope and deliverables', exclusions:'Exclusions and dependencies', milestones:'Timing and milestones',
  terms:'Payment terms', changes:'Change requests', acceptance:'Acceptance and handover',
};

function Field({label, value, set, type='text', options, ...rest}) {
  const props = {value:value ?? '', onChange:e=>set(e.target.value), ...rest};
  return <label className="desk-field">{label}
    {type==='area' ? <textarea rows={3} {...props}/> : options ? <select {...props}>
      {Object.entries(options).map(([k,v])=><option key={k} value={k}>{v}</option>)}
    </select> : <input type={type} {...props}/>}
  </label>;
}
function Action({children, ...props}) {
  return <button type="button" {...props}>{children}</button>;
}
function Balance({doc}) {
  return <div className="dq-summary">
    <span>Subtotal <b>{money(doc.subtotalCents)}</b></span>
    {doc.tax==='standard' && <span>GST (10%) <b>{money(doc.gstCents)}</b></span>}
    <span>Total AUD <b>{money(doc.totalCents)}</b></span>
  </div>;
}

// A separate document keeps the parent dashboard, cost assumptions and controls
// out of the browser print job. React renders customer text as text only.
const frameHtml = '<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><title>Deneo.AI</title></head><body></body></html>';
function Paper({doc, draft, close}) {
  const dialog = useRef(null);
  const [page,setPage] = useState(null);
  const invoice = !!doc.quoteNumber;
  const title = invoice ? (doc.tax==='standard'?'Tax invoice':'Invoice') : 'Project quote';
  useEffect(()=>{ dialog.current.showModal(); },[]);
  return <dialog className="dq-modal" ref={dialog} onClose={close} aria-label="Document preview">
    <div className="row-actions">
      <Action className="secondary" onClick={close}>Close</Action>
      <Action disabled={!page} onClick={()=>page.defaultView.print()}>Print or save PDF</Action>
    </div>
    <iframe title={title} srcDoc={frameHtml} onLoad={e=>{
      const current=e.currentTarget.contentDocument;
      current.title = (draft?'Draft ':'')+doc.number;
      setPage(current);
    }}/>
    {page && createPortal(<>
      <style>{`
        @page{size:A4;margin:16mm}
        *{box-sizing:border-box}body{margin:auto;max-width:790px;padding:4%;font:14px/1.5 Arial,sans-serif;color:#101f2b;overflow-wrap:anywhere}
        header,.dq-summary,section{display:flex;justify-content:space-between;align-items:start;gap:14px;flex-wrap:wrap}
        header{border-bottom:3px solid #00949c;padding-bottom:14px;margin-bottom:18px;align-items:center}
        img{display:block;width:146px;height:auto;background:#06141c;padding:10px;print-color-adjust:exact;-webkit-print-color-adjust:exact}
        section>div{flex:1 1 210px}h1{font-size:25px;line-height:1.15;margin:0}h2{font-size:15px;margin:18px 0 4px;break-after:avoid}
        p{margin:0;white-space:pre-wrap}strong{display:block;background:#edf8fa;color:#105a66;padding:10px;margin:0 0 16px}
        table{font-variant-numeric:tabular-nums;border-collapse:collapse;width:100%;font-size:13px;margin:20px 0 12px}
        th,td{text-align:right;border-bottom:1px solid #c6d4d9;padding:7px 3px}th:first-child,td:first-child{text-align:left;width:42%}
        tr,.dq-summary,footer{break-inside:avoid}.dq-summary{justify-content:flex-end;padding:8px 0}
        .dq-summary b{display:block}small,footer{color:#425863}footer{margin-top:26px;padding-top:10px;border-top:1px solid #c6d4d9}
        @media screen and (max-width:500px){body{font-size:13px}table{font-size:11px}th:first-child,td:first-child{width:32%}}
        @media print{body{padding:0} ${draft?'body:before{content:"DRAFT";position:fixed;inset:33% 0;text-align:center;font-size:100px;color:#00737a22;transform:rotate(-30deg)}':''}}
      `}</style>
      {draft && <strong>DRAFT · For discussion only. Pricing and terms are unconfirmed.</strong>}
      <header><img src={new URL('/deneo-wordmark.webp',window.location.origin).href} alt="Deneo.AI"/>
        <div><h1>{title}</h1>{doc.number}</div></header>
      <section><div><b>{doc.legalName || 'Supplier to confirm'}</b><br/>ABN {doc.abn || 'pending'}<br/>
        dene@deneo.ai · 0401 359 153</div><div><b>{doc.buyer || 'Buyer to confirm'}</b><br/>{doc.email}</div></section>
      <h2>{doc.focus || 'Project'}</h2>
      <p>Issued {date(doc.issueDate)} · {invoice?'Due '+date(doc.dueDate)+' · '+doc.quoteNumber:'Valid until '+date(doc.expires)}</p>
      {!invoice && <><h2>{parts.scope}</h2><p>{doc.scope}</p></>}
      <table><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>{doc.lines.map(l=><tr key={l.id}><td>{l.description || 'To confirm'}</td><td>{l.qty}</td>
          <td>{money(lineCents({...l,qty:'1'}) || null)}</td><td>{money(lineCents(l) || null)}</td></tr>)}</tbody>
      </table>
      <small>{doc.tax==='standard'?'All items are taxable. Rates exclude GST.':doc.tax==='none'?'No GST charged.':'GST status to confirm.'}</small>
      <Balance doc={doc}/>
      {invoice ? <>
        <h2>Payments received {money(received(doc))} · Balance {money(doc.totalCents-received(doc))}</h2>
        {doc.payments.map((p,i)=><p key={i}>{date(p.date)} · {money(p.cents)}</p>)}
        {doc.totalCents>received(doc) && <><h2>How to pay</h2><p>{doc.method}</p></>}
      </> : Object.entries(parts).slice(1).map(([key,label])=><div key={key}><h2>{label}</h2><p>{doc[key] || 'To confirm'}</p></div>)}
      <footer>Deneo.AI · deneo.ai · All amounts in Australian dollars</footer>
    </>,page.body)}
  </dialog>;
}

function Estimator({q,patch}) {
  const cost = q.cost;
  const budget = estimate(cost);
  return <details className="desk-card dq-internal">
    <summary>Private cost check</summary>
    <p className="muted">Only visible here. The estimate never changes client prices.</p>
    <div className="desk-grid">{Object.entries({hours:'Labour hours',rate:'Internal hourly cost ($)',extras:'Other costs ($)',risk:'Contingency (%)'}).map(([key,label])=>
      <Field key={key} label={label} value={cost[key]} inputMode="decimal" set={v=>patch({cost:{...cost,[key]:v}})}/>)}</div>
    {budget != null ? <p>Estimated cost <b>{money(budget)}</b> · Before-tax difference <b>{money(quoteTotals(q).subtotalCents-budget)}</b></p>
      : <p className="muted">Enter hours and cost per hour. Optional contingency is 0 to 100%.</p>}
  </details>;
}

function QuoteEditor({q,patch}) {
  const field = (key,label,props={}) => <Field key={key} label={label} value={q[key]}
    set={v=>patch({[key]:v,...(['legalName','abn','tax'].includes(key)?{verified:false}:{})})} {...props}/>;
  const problems = issues(q);
  return <>
    <div className="desk-card desk-grid">
      {field('focus','Service',{options:{'':'Choose a starting point', ...Object.fromEntries(services.map(s=>[s,s]))}})}
      {field('buyer','Client or organisation')}
      {field('email','Client email',{type:'email'})}
      {field('legalName','Your registered legal name')}
      {field('abn','Supplier ABN',{inputMode:'numeric'})}
      {field('tax','GST treatment',{options:{'':'Choose after checking',none:'Not registered for GST',standard:'Registered · all services taxable at 10%'}})}
      <label className="dq-check wide"><input type="checkbox" checked={q.verified} onChange={e=>patch({verified:e.target.checked})}/>I verified the supplier identity, ABN and tax status against the register.</label>
      <a className="wide" href="https://abr.business.gov.au/" target="_blank" rel="noreferrer">Check ABN Lookup</a>
      {field('issueDate','Issue date',{type:'date',max:today()})}
      {field('expires','Valid until',{type:'date',min:q.issueDate})}
    </div>
    <div className="desk-card desk-grid">
      {Object.entries(parts).map(([key,label])=>field(key,label,{type:'area'}))}
    </div>
    <Estimator q={q} patch={patch}/>
    <div className="desk-card">
      <h3>Client pricing</h3>
      <p className="muted">Separate the deposit and later milestones into their own lines to invoice them individually. Enter AUD before any GST.</p>
      {q.lines.map((line,index)=>{
        const edit = (key,label,props={})=><Field label={label} value={line[key]} set={v=>patch({lines:q.lines.map(l=>l.id===line.id?{...l,[key]:v}:l)})} {...props}/>;
        return <div className="dq-line" key={line.id}>
          {edit('description','Item '+(index+1))}
          {edit('qty','Quantity',{inputMode:'decimal'})}
          {edit('rate','Rate ($)',{inputMode:'decimal'})}
          <Action className="secondary" aria-label={'Remove item '+(index+1)} disabled={q.lines.length===1}
            onClick={()=>patch({lines:q.lines.filter(l=>l.id!==line.id)})}>Remove</Action>
        </div>;
      })}
      <Action className="secondary" onClick={()=>patch({lines:[...q.lines,newLine()]})}>Add item</Action>
      <Balance doc={{...q,...quoteTotals(q)}}/>
    </div>
    {problems.length ? <details className="dq-internal"><summary>Before finalising · {problems.length} checks</summary>
      {problems.map(msg=><p key={msg}>{msg}</p>)}</details> : null}
    <Action disabled={!!problems.length || q.issueDate>today() || q.expires<today()} onClick={()=>patch({status:'issued'})}>Finalise quote for printing</Action>
  </>;
}

function Billing({q,invoices,update,show}) {
  const remaining=unbilled(q,invoices);
  const [ids,select] = useState([]);
  const [issueDate,issue] = useState(today);
  const [dueDate,due] = useState('');
  const [method,methodTo] = useState('');
  const [error,warn] = useState('');
  function create(){
    try {
      const invoice=invoiceFor(q,invoices,{ids,issueDate,dueDate,method});
      update({invoices:[...invoices,invoice]});
      select([]);warn('');show(invoice);
    } catch(e){warn(e.message);}
  }
  return <>
    {remaining.length>0 && <div className="desk-card">
      <h3>Invoice approved work</h3>
      <p className="muted">Select items ready to bill under the agreed milestones. Each can only be billed once.</p>
      {remaining.map(l=><label className="dq-check" key={l.id}>
        <input type="checkbox" checked={ids.includes(l.id)} onChange={e=>select(e.target.checked?[...ids,l.id]:ids.filter(id=>id!==l.id))}/>
        {l.description} · {money(lineCents(l))}</label>)}
      <div className="desk-grid">
        <Field label="Issue date" type="date" min={q.acceptedOn} max={today()} value={issueDate} set={issue}/>
        <Field label="Due date" type="date" min={issueDate} value={dueDate} set={due}/>
      </div>
      <Field label="Payment instructions" value={method} set={methodTo} type="area"/>
      <Balance doc={{tax:q.tax,...quoteTotals({...q,lines:remaining.filter(l=>ids.includes(l.id))})}}/>
      {error && <p role="alert">{error}</p>}
      <Action disabled={!ids.length} onClick={create}>Create invoice and preview</Action>
    </div>}
    {invoices.map(invoice=><Invoice key={invoice.id} invoice={invoice} open={()=>show(invoice)}
      change={next=>update({invoices:invoices.map(i=>i.id===invoice.id?next:i)})}/>)}
  </>;
}

function Invoice({invoice, open, change}) {
  const [amount,setAmount]=useState(''), [when,setWhen]=useState(today), [reference,setRef]=useState(''), [error,warn]=useState('');
  const balance=invoice.totalCents-received(invoice);
  function pay(){
    try{change(addPayment(invoice,amount,when,reference));setAmount('');setRef('');warn('');}
    catch(e){warn(e.message);}
  }
  return <div className="desk-card">
    <h3>{invoice.number} · {!balance?'Paid':invoice.dueDate<today()?'Overdue':received(invoice)?'Part paid':'Unpaid'}</h3>
    <p>Due {date(invoice.dueDate)} · {money(balance)} remaining of {money(invoice.totalCents)}</p>
    <Action className="secondary" onClick={open}>View invoice</Action>
    {invoice.payments.map(p=><p key={p.reference}>{date(p.date)} · {p.reference} · {money(p.cents)}</p>)}
    {balance>0 && <details className="dq-internal"><summary>Record money received</summary>
      <div className="desk-grid">
        <Field label="Payment ($)" value={amount} set={setAmount} inputMode="decimal"/>
        <Field label="Received on" type="date" value={when} set={setWhen} min={invoice.issueDate} max={today()}/>
        <Field label="Bank or receipt reference" value={reference} set={setRef}/>
      </div>
      {error && <p role="alert">{error}</p>}
      <Action onClick={pay}>Record payment</Action>
    </details>}
  </div>;
}

export default function Quotes({deal,update,supplier}) {
  const q=deal.quote;
  const [preview,show]=useState(null);
  const [when,setWhen]=useState(today),[approval,setApproval]=useState(''),[error,warn]=useState('');
  if(!q) return <div className="desk-card">
    <h3>Quote this project</h3><p>Set a scope and price for this client. Your internal costs stay private.</p>
    <Action onClick={()=>update({quote:{...newQuote(deal),...supplier}})}>Start a quote</Action>
  </div>;
  const patch=fields=>update({quote:{...q,...fields}});
  const draft=q.status==='draft';
  function accept(){
    try{update({quote:acceptQuote(q,when,approval)});warn('');}catch(e){warn(e.message);}
  }
  return <div className="dq">
    <div className="desk-card">
      <h3>{q.number} · {draft?'Draft':q.status==='issued'?'Finalised':'Accepted'}</h3>
      <p className="muted">Save the deal after each change. Printing creates a local copy. Nothing is sent automatically.</p>
      {!draft && <Balance doc={{tax:q.tax,...quoteTotals(q)}}/>}
      <Action className="secondary" onClick={()=>show(clientQuote(q))}>{draft?'Preview draft':'View quote'}</Action>
    </div>
    {draft && <QuoteEditor q={q} patch={patch}/>}
    {q.status==='issued' && <div className="desk-card">
      <h3>Record written acceptance</h3>
      <p className="muted">Only record a client’s actual approval. If terms change before approval, prepare a new revision.</p>
      <div className="desk-grid">
        <Field label="Accepted on" type="date" min={q.issueDate} max={q.expires<today()?q.expires:today()} value={when} set={setWhen}/>
        <Field label="Signed document or email reference" value={approval} set={setApproval}/>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="row-actions">
        <Action onClick={accept}>Record acceptance</Action>
        <Action className="secondary" onClick={()=>{const next=newQuote(deal);patch({status:'draft',number:next.number,issueDate:today(),expires:'',verified:false});}}>
          Revise with a new number
        </Action>
      </div>
    </div>}
    {q.status==='accepted' && <Billing q={q} invoices={deal.invoices || []} update={update} show={show}/>}
    {preview && <Paper doc={preview} draft={draft} close={()=>show(null)}/>}
  </div>;
}
