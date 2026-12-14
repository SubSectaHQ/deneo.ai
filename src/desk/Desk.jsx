import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowLeft, Plus, Lock, Download, Search, ChevronRight, Check } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import Quotes from './Quotes.jsx';
import {finance} from './quotes.js';
import {derive,download,persist,seal,unseal,vaultKey} from './vault';
import {channels,stages,today,newDeal,saveDeal,research,report,normal} from './pipeline';
import {Outreach,Delivery,Field,Choice,ImportPanel} from './Tools';
import './desk.css';

const money=n=>new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',minimumFractionDigits:0}).format(n);
const label=d=>d.organisation||d.name||'New opportunity';
const due=d=>d.due&&d.due<=today()&&!['Lost','Delivered'].includes(d.stage);
const Brand=()=> <a href="/" aria-label="Deneo home"><img width="137" alt="Deneo.AI" src="/deneo-wordmark.webp"/></a>;

function Unlock({open}){
  const [file,setFile]=useState(null),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const [saved]=useState(()=>{try{return localStorage.getItem(vaultKey)}catch{return null}});
  const create=!saved&&!file;
  async function start(e){
    e.preventDefault();
    const fields=new FormData(e.currentTarget),pass=String(fields.get('pass'));
    setBusy(true);setMessage('');
    try{
      if(create&&pass!==fields.get('again'))throw Error('The passphrases do not match.');
      if(file&&file.size>8000000)throw Error('That file is too large.');
      const state=create?{session:await derive(pass),data:{deals:[],stops:[]}}:await unseal(pass,file?await file.text():saved);
      state.session.previous=saved;
      if(create||file)await persist(state.session,state.data);
      open(state);
    }catch(err){setMessage(err.message)}finally{setBusy(false)}
  }
  return <div className="desk-access">
    <div><Brand/><h1>Business <br/>desk</h1><p>Enquiries, quotes and project delivery in one private workspace.</p></div>
    <form onSubmit={start} className="desk-card">
      <Lock size={20}/><h2>{file?'Restore backup':create?'Start on this device':'Unlock your records'}</h2>
      <p>Encrypted in this browser. No automatic sync. Keep the passphrase and download a backup before clearing site data or switching devices. Lost passphrases cannot be reset.</p>
      <label>{create?'Choose a passphrase':'Passphrase'}<input required name="pass" minLength={14} type="password" autoComplete={create?'new-password':'current-password'} placeholder="At least 14 characters"/></label>
      {create&&<label>Repeat passphrase<input name="again" required type="password" autoComplete="new-password"/></label>}
      {!saved&&<label>Or restore an encrypted desk backup<input type="file" accept=".json" onChange={e=>setFile(e.target.files?.[0])}/></label>}
      {message&&<div role="alert">{message}</div>}
      <button disabled={busy}>{busy?'Opening…':file?'Restore and open':create?'Create workspace':'Unlock'} <ChevronRight size={17}/></button>
      <a href="/admin" className="muted">Original admin <ArrowUpRight size={14}/></a>
    </form>
  </div>;
}

function Overview({deals}){
  const result=report(deals,finance);
  const amounts=[['Open proposals',result.pipeline],['Outstanding',result.outstanding],['Collected',result.paid],['Monthly support',result.recurring]];
  return <>
    <div className="desk-tiles">{amounts.map(([k,v])=><div key={k}><span>{k}</span><strong>{money(v)}</strong></div>)}</div>
    <details className="desk-card">
      <summary>Performance by source · {result.qualified} qualified calls · {result.proposals} proposed · {result.won} won</summary>
      <p className="muted">All recorded opportunities. Won includes delivered work. Calls count once per opportunity. Totals in AUD.</p>
      <div className="desk-scroll"><table><thead><tr>{['Source','Records','Calls','Proposed','Won','Collected'].map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{channels.map(c=>{
        const subset=deals.filter(d=>d.source===c);
        if(!subset.length)return null;
        const m=report(subset,finance);
        return <tr key={c}><td>{c}</td><td>{subset.length}</td><td>{m.qualified}</td><td>{m.proposals}</td><td>{m.won}</td><td>{money(m.paid)}</td></tr>;
      })}</tbody></table></div>
      <p>Review each week. If few calls identify a costly problem, change the question. If proposals stall, check the decision maker and scope before increasing volume.</p>
    </details>
  </>;
}

function Record({deal:d,update,tab,setTab,data}){
  const [note,setNote]=useState('');
  const tabs=['Details','Follow-up','Quote & invoice','Delivery'];
  const field=(key,title,type='text',extras={})=><Field label={title} value={d[key]} onChange={v=>update({[key]:v})} type={type} {...extras}/>;
  return <>
    <div className="desk-tabs">{tabs.map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
    {tab==='Details'&&<>
      <div className="desk-grid">
        <section className="desk-card"><h2>Contact</h2>
          {field('organisation','Organisation')}{field('name','Contact person')}
          <Field label="Email" type="email" value={d.email} onChange={email=>update({email,emailOptIn:false,proof:'',purpose:'',consentDate:'',consentFor:''})}/>
          {field('phone','Phone','tel')}{field('url','Business website or evidence URL','url')}
          <Choice label="Source" options={channels} value={d.source} onChange={source=>update({source})}/>
        </section>
        <section className="desk-card"><h2>Next step</h2>
          <Choice label="Pipeline stage" options={stages} value={d.stage} onChange={stage=>update({stage})}/>
          {field('next','Action')}{field('due','Due date','date')}{field('brief','Project brief','textarea')}
          {field('monthly','Agreed monthly support (AUD)','number',{min:0,step:0.01})}
          <label className="check"><input type="checkbox" checked={!!d.held} onChange={e=>update({held:e.target.checked})}/> Qualified call held</label>
        </section>
      </div>
      <section className="desk-card"><h2>Activity</h2>
        <Field label="Conversation or decision" type="textarea" value={note} onChange={setNote}/>
        <button className="secondary" disabled={!note.trim()} onClick={()=>{update({events:[...d.events,{date:today(),text:note.trim()}]});setNote('')}}>Add entry</button>
        {d.events.slice().reverse().map((e,i)=><p className="desk-event" key={i}><time>{e.date}</time> {e.text}</p>)}
      </section>
    </>}
    {tab==='Follow-up'&&<Outreach {...{d,data,update,field}}/>}
    {tab==='Quote & invoice'&&<Quotes deal={d} update={update}/>}
    {tab==='Delivery'&&<Delivery {...{d,field,update}}/>}
  </>;
}

function Workspace({state,lock}){
  const [data,setData]=useState(state.data),[draft,setDraft]=useState(null),[tab,setTab]=useState('Details');
  const [filter,setFilter]=useState('All'),[q,setQ]=useState(''),[panel,setPanel]=useState(false);
  const [status,setStatus]=useState(''),[error,setError]=useState(''),[saving,setSaving]=useState(false);
  const [changed,setChanged]=useState(false);
  const top=useRef(null);
  useEffect(()=>{
    const leave=e=>{if(changed){e.preventDefault();e.returnValue=true}};
    window.addEventListener('beforeunload',leave);
    return ()=>window.removeEventListener('beforeunload',leave);
  },[changed]);
  function edit(d){
    setStatus('');setError('');setDraft(d);setTab('Details');setPanel(false);setChanged(false);
    window.scrollTo(0,0);
    top.current?.focus();
  }
  function safeLeave(fn){if(!changed || window.confirm('Discard unsaved changes?'))fn()}
  async function commit(next){
    setStatus('');setError('');setSaving(true);
    try{
      await persist(state.session,next);setData(next);setChanged(false);
      if(draft)setDraft(next.deals[0]);else setPanel(false);
      setStatus('Saved on this device. Download a backup to keep a second copy.');
    }catch(e){setError(e.message)}finally{setSaving(false)}
  }
  function save(){
    try{commit(saveDeal(data,draft))}catch(e){setError(e.message)}
  }
  function add(rows){
    try{
      const imported=research(rows,data.deals);
      if(!imported.length)throw Error('No new businesses. Matching names and domains were skipped.');
      commit({...data,deals:[...imported,...data.deals]});setFilter('All');setQ('');
    } catch(err){setError(err.message)}
  }
  const list=data.deals.filter(d=>(filter==='All'||d.stage===filter||(filter==='Due'&&due(d)))&&
    normal([d.name,d.email,d.organisation,d.brief,d.next].join(' ')).includes(normal(q))).sort((a,b)=>Number(!!due(b))-Number(!!due(a))||(a.due||'z').localeCompare(b.due||'z'));
  return <div className="desk-shell">
    <header className="desk-top"><Brand/><div className="row-actions">
      <button className="secondary" disabled={saving||changed} onClick={()=>download(state.session.previous,'Deneo-desk-'+today()+'.json')}><Download size={16}/> Backup</button>
      <button className="secondary" disabled={saving} onClick={()=>safeLeave(lock)}><Lock size={15}/> Lock</button>
    </div></header>
    <div className="desk-heading" tabIndex={-1} ref={top}>
      <div>{draft?<button className="desk-back" disabled={saving} onClick={()=>safeLeave(()=>edit(null))}><ArrowLeft size={16}/> Pipeline</button>:<p className="eyebrow">Private · Local to this browser</p>}
      <h1>{draft?label(draft):'Business desk'}</h1></div>
      <div className="row-actions">
        {!draft?<><button className="secondary" onClick={()=>setPanel(!panel)}>{panel?'Close import':'Research import'}</button>
          <button onClick={()=>edit(newDeal())}><Plus size={17}/> New opportunity</button></>:
          <button disabled={saving} onClick={save}><Check size={16}/>{saving?'Saving…':changed?'Save changes':'Save record'}</button>}
      </div>
    </div>
    {error&&<p role="alert">{error}</p>}
    {status&&<p role="status">{status}</p>}
    <fieldset disabled={saving} className="desk-body">
      {!draft?<>{panel&&<ImportPanel add={add}/>}
        <Overview deals={data.deals}/>
        <div className="desk-tools"><h2>Pipeline</h2><div className="row-actions"><label className="desk-search"><Search size={16}/><input type="search" placeholder="Search records" aria-label="Search records" value={q} onChange={e=>setQ(e.target.value)}/></label>
        <select aria-label="Filter by stage" value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Due',...stages].map(x=><option key={x}>{x}</option>)}</select></div></div>
        {!list.length&&<section className="desk-card"><h2>{data.deals.length?'No matches':'Add your first opportunity'}</h2>
        <p>{data.deals.length?'Try another stage or search.':'Add a website enquiry from your inbox, or import researched businesses. Nothing is emailed from this workspace.'}</p></section>}
        {list.map(d=><button key={d.id} className="desk-item" onClick={()=>edit(d)}>
          <strong>{label(d)}<small>{d.name!==label(d)?d.name:d.source}</small></strong><span>{d.stage}</span>
          <span>{d.next||'Set next step'}<small className={due(d)?'urgent':''}>{d.due||'No due date'}</small></span>
          <span>{money(finance(d).quoted)}<small>Quote</small></span><ChevronRight size={17}/></button>)}
        <p className="muted">{data.stops.length} suppressed · No automatic sends · Dates in Brisbane time</p>
      </>:<Record key={draft.id} deal={draft} data={data} tab={tab} setTab={setTab} update={patch=>{setChanged(true);setStatus('');setError('');setDraft(v=>{
      const stage=patch.quote?.status==='issued' && v.quote?.status!=='issued'?'Proposal':
        patch.quote?.status==='accepted' && v.quote?.status!=='accepted'?'Won':v.stage;
      return {...v,stage,...patch};
    })}}/>}
    </fieldset>
    {draft&&<div className="row-actions"><button disabled={saving} onClick={save}>Save record</button>{changed&&<span className="muted">Unsaved changes</span>}</div>}
  </div>;
}
export default function Desk(){
  const [state,open]=useState(null);
  useEffect(()=>{
    const lock=()=>open(null);
    window.addEventListener('pagehide',lock);
    return ()=>window.removeEventListener('pagehide',lock);
  },[]);
  useSeo('/admin/desk');
  return <main className="desk">{state?<Workspace state={state} lock={()=>open(null)}/>:<Unlock open={open}/>}</main>;
}
