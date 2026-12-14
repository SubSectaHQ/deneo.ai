import {useState} from 'react';
import {inbox} from './cloud';
import {fromInquiry} from './pipeline';

export default function Inbox({cloud,deals,edit}){
  const [rows,setRows]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
  async function load(){
    setBusy(true);setError('');
    try{setRows(await inbox(cloud.token))}catch{setError('Cannot fetch enquiries. Sign in again using your owner link.')}finally{setBusy(false)}
  }
  const pending=rows?.filter(r=>!deals.some(d=>d.inquiryId===r.id));
  return <section className="desk-card">
    <div className="row-actions"><button onClick={load} disabled={busy} className="secondary">{busy?'Checking…':rows?'Refresh inbox':'Check website enquiries'}</button>
      {rows&&<button className="secondary" onClick={()=>setRows(null)}>Hide</button>}</div>
    {error&&<p role="alert">{error}</p>}
    {rows&&<><p>{pending.length} unimported among the latest {rows.length} submissions. Check each request before saving. A request is not marketing permission.</p>
      {pending.map(r=><button className="desk-item" key={r.id} onClick={()=>edit(fromInquiry(r))}>
        <strong>{r.organisation||r.name}<small>{r.email}</small></strong><span>{r.created_at?.slice(0,10)}</span>
        <span>{r.brief?.slice(0,110)}</span><span>Review</span></button>)}</>}
  </section>;
}
