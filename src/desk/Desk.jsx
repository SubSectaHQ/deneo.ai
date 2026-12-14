import { useEffect, useState } from 'react';
import { ArrowUpRight, Lock, ChevronRight } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { derive, download, persist, unseal, vaultKey } from './vault';
import { today } from './pipeline';
import { normaliseWorkspace } from './operations.js';
import { available, callback, signIn, redeem, connect, signOut } from './cloud';
import Workspace from './Workspace.jsx';
import './desk.css';

const Brand = () => <a href="/" aria-label="Deneo home"><img width="137" alt="Deneo.AI" src="/deneo-wordmark.webp" /></a>;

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
      state.data=normaliseWorkspace(state.data);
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
    <div><Brand/><p className="cc-kicker">Your private workspace</p><h1>Command <br/>centre</h1><p>Clients, delivery and the work behind Deneo.AI. One clear view of what comes next.</p><div className="cc-access-features"><span>Enquiries & pipeline</span><span>Projects & tasks</span><span>Quotes & cashflow</span></div></div>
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
      <a href="/admin/legacy" className="muted">Earlier admin records <ArrowUpRight size={14}/></a>
    </form>}
    </div>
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
