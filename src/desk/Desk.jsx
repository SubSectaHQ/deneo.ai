import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowLeft, Plus, Lock, Download, Search, ChevronRight, Check } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import Quotes from './Quotes.jsx';
import {finance} from './quotes.js';
import {derive,download,persist,unseal,vaultKey} from './vault';
import {channels,stages,today,newDeal,saveDeal,research,report,normal} from './pipeline';
import {Outreach,Delivery,Field,Choice,ImportPanel} from './Tools';
import './desk.css';
import {available,callback,signIn,redeem,connect,backup,signOut} from './cloud';
import Inbox from './Inbox';

const money=n=>new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',minimumFractionDigits:0}).format(n);
const label=d=>d.organisation||d.name||'New opportunity';
const due=d=>d.due&&d.due<=today()&&!['Lost','Delivered'].includes(d.stage);
const Brand=()=> <a href="/" aria-label="Deneo home"><img width="137" alt="Deneo.AI" src="/deneo-wordmark.webp"/></a>;

function Unlock({open,cloud,checking,alert,pending,confirmLink,cancelLink}){
  const [sent,setSent]=useState(false);
  const [useRemote,setUseBackup]=useState(false);
  async function emailLink(e){
    e.preventDefault();setBusy(true);setMessage('');
    try{await signIn(String(new FormData(e.currentTarget).get('email')));setSent(true)}
    catch(err){setMessage(err.message)}finally{setBusy(false)}
  }
  const [file,setFile]=useState(null),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const [saved]=useState(()=>{try{return localStorage.getItem(vaultKey)}catch{return null}});
  const remote=useRemote&&cloud?.box;
  const create=!saved&&!file&&!remote;
  async function start(e){
    e.preventDefault();
    const fields=new FormData(e.currentTarget),pass=String(fields.get('pass'));
    setBusy(true);setMessage('');
    try{
      if(create&&pass!==fields.get('again'))throw Error('The passphrases do not match.');
      if(file&&file.size>8000000)throw Error('That file is too large.');
      const state=create?{session:await derive(pass),data:{deals:[],stops:[]}}:await unseal(pass,remote||(file?await file.text():saved));
      state.session.previous=saved;
      if(remote && saved!==remote && saved){
        if(!window.confirm('Restore this backup over your local records? Download your current copy first if it contains unsaved work.'))return;
      }
      if(remote && saved!==remote){
        if(localStorage.getItem(vaultKey)!==saved)throw Error('Your local data changed. Reload and try again.');
        localStorage.setItem(vaultKey,remote);
        state.session.previous=remote;
      }
      if(create||file)await persist(state.session,state.data);
      state.cloud=cloud;
      open(state);
    }catch(err){setMessage(err.message)}finally{setBusy(false)}
  }
  return <div className="desk-access">
    <div><Brand/><h1>Business <br/>desk</h1><p>Enquiries, quotes and project delivery in one private workspace.</p></div>
    <div className="desk-body">
    {alert&&<p role="alert">{alert}</p>}
    {checking?<p>Verifying owner access…</p>:pending?<section className="desk-card">
      <h2>Confirm sign-in</h2>
      <p>Continue if you requested this Deneo.AI email on a device you trust. Your private records will stay locked until you enter your passphrase.</p>
      <button onClick={confirmLink}>Continue to Business Desk <ChevronRight size={17}/></button>
      <button className="secondary" onClick={cancelLink}>Cancel sign-in</button>
    </section>:!cloud && available?<form className="desk-card" onSubmit={emailLink}>
      <h2>Connect website enquiries</h2>
      <p>Sign in first for the owner inbox, billing profile and encrypted online backup. This does not unlock your records.</p>
      {sent?<p role="status">Check your inbox for a message from Deneo.AI. Open the link on this device and confirm sign-in.</p>:<>
        <label>Owner email<input type="email" required name="email" autoComplete="email"/></label>
        <button disabled={busy}>Email a sign-in link</button></>}
    </form>:null}
    {!checking&&!pending&&<form onSubmit={start} className="desk-card">
      {cloud&&<p role="status">Owner connected · {cloud.box?'Online backup v'+cloud.revision:'No online backup yet'}</p>}
      {cloud?.box&&cloud.box!==saved&&<>
        <label className="check"><input type="checkbox" checked={useRemote} onChange={e=>setUseBackup(e.target.checked)}/> Restore online backup instead</label>
        {saved&&<button type="button" className="secondary" onClick={()=>download(saved,'Deneo-local-'+today()+'.json')}>Download current local copy</button>}
      </>}
      <Lock size={20}/><h2>{file||remote?'Restore backup':create?'Start on this device':'Unlock your records'}</h2>
      <p>Encrypted in this browser. No automatic sync. Keep the passphrase and download a backup before clearing site data or switching devices. Lost passphrases cannot be reset.</p>
      <label>{create?'Choose a passphrase':'Passphrase'}<input required name="pass" minLength={14} type="password" autoComplete={create?'new-password':'current-password'} placeholder="At least 14 characters"/></label>
      {create&&<label>Repeat passphrase<input name="again" required type="password" autoComplete="new-password"/></label>}
      {!saved&&!remote&&<label>Or restore an encrypted desk backup<input type="file" accept=".json" onChange={e=>setFile(e.target.files?.[0])}/></label>}
      {message&&<div role="alert">{message}</div>}
      <button disabled={busy}>{busy?'Opening…':file||remote?'Restore and open':create?'Create workspace':'Unlock'} <ChevronRight size={17}/></button>
      <a href="/admin" className="muted">Original admin <ArrowUpRight size={14}/></a>
    </form>}
    </div>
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

function Record({deal:d,update,tab,setTab,data,supplier}){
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
    {tab==='Quote & invoice'&&<Quotes deal={d} update={update} supplier={supplier}/>}
    {tab==='Delivery'&&<Delivery {...{d,field,update}}/>}
  </>;
}

function Workspace({state,lock}){
  const [data,setData]=useState(state.data),[draft,setDraft]=useState(null),[tab,setTab]=useState('Details');
  const [filter,setFilter]=useState('All'),[q,setQ]=useState(''),[panel,setPanel]=useState(false);
  const [status,setStatus]=useState(''),[error,setError]=useState(''),[saving,setSaving]=useState(false);
  const [changed,setChanged]=useState(false);
  const top=useRef(null);
  async function upload(){
    const cloud=state.cloud;setSaving(true);setStatus('');setError('');
    try{
      if(localStorage.getItem(vaultKey)!==state.session.previous)throw Error('Newer local records exist. Lock and reopen before backing up.');
      if(cloud.box&&!window.confirm('Replace the online backup with all saved records on this device? This does not merge the two copies.'))return;
      await backup(cloud,state.session.previous);setStatus('Encrypted backup saved online · version '+cloud.revision);
    }catch(err){setError(err.message)}finally{setSaving(false)}
  }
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
      {state.cloud&&<button className="secondary" disabled={saving||changed} onClick={upload}>Back up online</button>}
      <button className="secondary" disabled={saving||changed} onClick={()=>download(state.session.previous,'Deneo-desk-'+today()+'.json')}><Download size={16}/> Local copy</button>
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
      {!draft?<>{panel&&<ImportPanel add={add} existing={data.deals} channel={state.cloud?.researchChannel}/>}
        <Overview deals={data.deals}/>
        {state.cloud&&<Inbox cloud={state.cloud} deals={data.deals} edit={edit}/>}
        <div className="desk-tools"><h2>Pipeline</h2><div className="row-actions"><label className="desk-search"><Search size={16}/><input type="search" placeholder="Search records" aria-label="Search records" value={q} onChange={e=>setQ(e.target.value)}/></label>
        <select aria-label="Filter by stage" value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Due',...stages].map(x=><option key={x}>{x}</option>)}</select></div></div>
        {!list.length&&<section className="desk-card"><h2>{data.deals.length?'No matches':'Add your first opportunity'}</h2>
        <p>{data.deals.length?'Try another stage or search.':'Add a website enquiry from your inbox, or import researched businesses. Nothing is emailed from this workspace.'}</p></section>}
        {list.map(d=><button key={d.id} className="desk-item" onClick={()=>edit(d)}>
          <strong>{label(d)}<small>{d.name!==label(d)?d.name:d.source}</small></strong><span>{d.stage}</span>
          <span>{d.next||'Set next step'}<small className={due(d)?'urgent':''}>{d.due||'No due date'}</small></span>
          <span>{money(finance(d).quoted)}<small>Quote</small></span><ChevronRight size={17}/></button>)}
        <p className="muted">{data.stops.length} suppressed · No automatic sends · Dates in Brisbane time</p>
      </>:<Record key={draft.id} deal={draft} data={data} supplier={state.cloud?.supplier} tab={tab} setTab={setTab} update={patch=>{setChanged(true);setStatus('');setError('');setDraft(v=>{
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
  const [login]=useState(callback);
  const [cloud,attach]=useState(null);
  const [checking,check]=useState(!!login.token);
  const [pending,setPending]=useState(!!login.ticket&&!login.token&&!login.expired);
  const cancelLink=()=>{login.ticket=null;setPending(false)};
  async function confirmLink(){
    if(!login.ticket||checking)return;
    const ticket=login.ticket;
    cancelLink();check(true);warn('');
    try{attach(await connect(await redeem(ticket)))}
    catch(err){warn(err.message)}
    finally{check(false)}
  }
  const [alert,warn]=useState(login.expired?'This link expired. Request a new one.':'');
  useEffect(()=>{
    let alive=true;
    if(login.token)connect(login.token).then(c=>{if(alive)attach(c)})
      .catch(err=>{if(alive)warn(err.message)}).finally(()=>{if(alive)check(false);login.token=null});
    const clear=()=>{login.ticket=null;setPending(false);open(null);attach(null)};
    window.addEventListener('pagehide',clear);
    return ()=>{alive=false;window.removeEventListener('pagehide',clear)};
  },[login]);
  function lock(){signOut(cloud?.token);open(null);attach(null)}
  useSeo('/admin/desk');
  return <main className="desk">{state?<Workspace state={state} lock={lock}/>:<Unlock {...{open,cloud,checking,alert,pending,confirmLink,cancelLink}}/>}</main>;
}
