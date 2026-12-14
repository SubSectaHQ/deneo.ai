export const stages=['Research','Enquiry','Discovery','Proposal','Won','Delivered','Lost'];
export const outcomes=['No contact','Replied','Booked','Unsubscribed','Declined','Hard bounce','Complaint'];
export const stopReasons=outcomes.slice(3);
export const channels=['Website','Referral','Event','AV hire','Gym','Research','Other'];
export const today=()=>new Date(Date.now()+36000000).toISOString().slice(0,10);
export const normal=s=>String(s||'').trim().toLowerCase();
export const newDeal=()=>({id:crypto.randomUUID(),created:today(),name:'',organisation:'',email:'',brief:'',source:'Referral',stage:'Enquiry',outcome:outcomes[0],next:'',due:'',notes:'',proof:'',consentDate:'',purpose:'',events:[],tasks:[]});
export function validSource(value) {
  try {
    const u=new URL(value);
    return u.protocol==='https:' && !u.username && !u.password && u.host.includes('.') && !u.search && !u.hash;
  } catch {return false;}
}
const domain=s=>validSource(s)?new URL(s).hostname.replace(/^www\./,''):'';
const researchFields=['name','url','location','fact','hypothesis','question','role','scores','checked'];
const draftFields={improvement:999,subject:159,body:999};
const plainResearchText=(value,max,multiline=false)=>typeof value==='string' && !!value.trim() && value.length<=max &&
  !value.includes('@') && !/<\/?[a-z][^>]*>/i.test(value) &&
  !(multiline?/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/:/[\x00-\x1f\x7f-\x9f\u2028\u2029\u202a-\u202e\u2066-\u2069]/).test(value);
export function parseResearch(input) {
  const body=String(input).trim();
  if(new TextEncoder().encode(body).length>300000)throw Error('Use less than 300 KB of research per batch.');
  try {
    const rows=JSON.parse(body.replace(/^\x60{3}(?:json)?\s*\n([\s\S]*?)\n\x60{3}$/i,'$1'));
    if(!Array.isArray(rows))throw Error();
    return rows;
  } catch {throw Error('Paste the JSON list only, starting with [ and ending with ].');}
}
export function research(list,existing){
  if(!Array.isArray(list)||list.length>50||!list.length)throw Error('Import between 1 and 50 research records.');
  const known=new Set(existing.flatMap(d=>[domain(d.url),normal(d.organisation)]).filter(Boolean));
  const rows=[];
  for(const r of list){
    const fields=['name','location','fact','hypothesis','question','role','checked'];
    if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).some(f=>!researchFields.includes(f)&&!Object.hasOwn(draftFields,f)))
      throw Error('Use only public research fields. Omit contacts, sender settings and delivery instructions.');
    if(fields.some(f=>typeof r[f]!=='string'||!r[f].trim()||r[f].length>999)||typeof r.url!=='string'||r.url.length>999||!validSource(r.url)||
       !Array.isArray(r.scores)||r.scores.length!==5||!r.scores.every(v=>[0,1,2].includes(v))||
       !/^\d{4}-\d{2}-\d{2}$/.test(r.checked)||r.checked>today()||!Number.isFinite(Date.parse(r.checked))||new Date(r.checked).toISOString().slice(0,10)!==r.checked||
       fields.some(f=>r[f].includes('@')))throw Error('Check the research fields, dates, scores and public HTTPS links. Omit personal contacts.');
    const proposed={};
    for(const [field,max] of Object.entries(draftFields)){
      if(!Object.hasOwn(r,field))continue;
      if(!plainResearchText(r[field],max,field==='body')||/^(?:to|cc|bcc|from|reply-to|return-path|subject)\s*:/im.test(r[field]))
        throw Error('Use plain text for the improvement, subject and body. Keep the subject on one line and omit contacts, email headers and signature.');
      proposed[field]=r[field].trim();
    }
    const host=domain(r.url);
    if(known.has(host)||known.has(normal(r.name)))continue;
    known.add(host); known.add(normal(r.name));
    const deal={...newDeal(),organisation:r.name,url:r.url,stage:'Research',source:'Research',next:'Verify the workflow and relationship',research:{
      location:r.location,fact:r.fact,hypothesis:r.hypothesis,question:r.question,role:r.role,checked:r.checked,scores:r.scores,...proposed}};
    deal.research.basis=researchBasis(deal);rows.push(deal);
  }
  return rows;
}
export function gate(deal,{deals,stops},date=today()) {
  const email=normal(deal.email);
  if(stopReasons.includes(deal.outcome)||stops.some(s=>s.email===email))return 'Stopped across this workspace';
  if(deal.outcome!==outcomes[0]||deal.appointment||['Lost','Won','Delivered'].includes(deal.stage))return 'Handle personally. Follow-ups paused';
  if(deal.stage==='Research')return 'Research only';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!deal.name?.trim())return 'Add a verified contact';
  if(deals.some(d=>d.id!==deal.id && normal(d.email)===email))return 'Resolve duplicate contact first';
  if(!deal.proof?.trim()||!deal.consentDate||deal.consentDate>date||!Number.isFinite(Date.parse(deal.consentDate))||
     !deal.purpose?.trim()||!deal.emailOptIn||normal(deal.consentFor)!==email)return 'Record express email permission and scope';
  if(!deal.observation?.trim())return 'Add the agreed topic';
  return '';
}
export function draftContext(d,data){
  return JSON.stringify([d.id,d.name,d.organisation,normal(d.email),d.url,d.research,d.observation,d.source,d.stage,
    d.outcome,d.proof,d.consentDate,d.purpose,!!d.emailOptIn,d.consentFor,d.appointment,gate(d,data)]);
}
function researchBasis(d){
  const r=d.research;
  return JSON.stringify([normal(d.organisation),String(d.url||'').trim(),r?.location,r?.fact,r?.hypothesis,r?.question,
    r?.role,r?.checked,r?.scores,r?.improvement,r?.subject,r?.body]);
}
export const researchNeedsReview=d=>!!d.research && d.research.basis!==researchBasis(d);
const singleLine=value=>String(value||'').replace(/[\x00-\x1f\x7f-\x9f\u2028\u2029\u202a-\u202e\u2066-\u2069]+/g,' ').replace(/\s+/g,' ').trim();
export function privateDraft(d){
  const review=researchNeedsReview(d),r=review?null:d.research;
  const organisation=singleLine(d.organisation),name=review?'':singleLine(d.name),observation=review?'':singleLine(d.observation);
  const greeting=name.split(/\s+/)[0]||(organisation?organisation+' team':'there');
  const subject=singleLine(r?.subject||observation||'A website idea for '+(organisation||'your business')).slice(0,159)||'A website idea';
  const intro=review?'I’m Dene, a Brisbane developer working remotely with businesses across Australia.':'I have an idea about '+(observation||'your website and business tools')+'.';
  const body=r?.body||'Hi '+greeting+',\n\n'+(r?.fact||intro)+
    '\n\n'+(r?.improvement||'Would a short online review be useful? I can use a fictional example to explore which steps your existing tools already cover.')+
    '\n\n'+(r?.question||'If useful, request a time for a free 15-minute review and I’ll confirm what fits.');
  return {subject,body:body+'\n\nDene Palmer\nDeneo.AI · dene@deneo.ai · 0401 359 153\nTo stop marketing emails, reply unsubscribe.'};
}
export function saveDeal(data,d){
  if(!d.name.trim()&&!d.organisation.trim()) throw Error('Enter a name or organisation.');
  const email=normal(d.email);
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('Check the email address.');
  if(d.monthly && (!/^\d{1,8}(\.\d{1,2})?$/.test(d.monthly)))throw Error('Check the monthly amount.');
  if(d.url && !validSource(d.url))throw Error('Use a public HTTPS page without query parameters.');
  const other=data.deals.filter(x=>x.id!==d.id);
  if(d.inquiryId!=null&&d.inquiryId!==''&&other.some(x=>x.inquiryId===d.inquiryId))throw Error("This submission is already in your pipeline.");
  const numbers=(d.invoices||[]).map(i=>normal(i.number));
  if(other.some(x=>x.invoices?.some(i=>numbers.includes(normal(i.number)))))throw Error('Another client has this invoice number.');
  if(d.appointment && other.some(x=>x.appointment && Math.abs(Date.parse(x.appointment+'+10:00')-Date.parse(d.appointment+'+10:00'))<900000))throw Error('Another 15-minute consultation overlaps that time.');
  const old=data.deals.find(x=>x.id===d.id);
  const stops=[...data.stops];
  if(stopReasons.includes(d.outcome)){
    if(!email)throw Error('Enter the address to suppress before recording this outcome.');
    if(!stops.some(s=>s.email===email))stops.push({email,date:today(),reason:d.outcome});
  }
  const events=d.events.length<(old?.events.length||0)?[...old.events]:[...d.events];
  if(!old||d.stage!==old.stage||d.outcome!==old.outcome)events.push({date:today(),text:d.stage+' · '+d.outcome});
  return {...data,deals:[{...d,email,events,updated:today()},...other],stops};
}
export function report(deals,finance) {
  const n=stage=>deals.filter(d=>d.stage===stage).length;
  const total={research:n('Research'),qualified:0,proposals:0,won:n('Won')+n('Delivered'),pipeline:0,paid:0,outstanding:0,recurring:0};
  for(const d of deals){
    const m=finance(d);
    if(d.held)total.qualified++;
    if(d.events?.some(e=>e.text.startsWith('Proposal · ')))total.proposals++;
    if(d.stage==='Proposal')total.pipeline+=m.quoted;
    if(['Won','Delivered'].includes(d.stage))total.recurring+=Number(d.monthly)||0;
    total.paid+=m.paid;total.outstanding+=m.outstanding;
  }
  return total;
}
// Allow-list only the client-approved parts. Internal notes and commercial working never leave the desk.
export function snapshot(d){
  return {project:d.publicName||d.organisation||d.name,updated:today(),status:d.publicUpdate||'',decision:d.decision||'',milestones:(d.tasks||[]).filter(t=>t.shared).map(t=>({name:t.name,done:t.done===true})),resources:(d.resources||[]).filter(t=>validSource(t.url)).map(({name,url})=>({name,url}))};
}
export function calendar(d){
  const start=Date.parse(d.appointment+'+10:00');
  const stamp=n=>new Date(n).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Deneo.AI//Consultation//EN','BEGIN:VEVENT','UID:'+d.id+'@deneo.ai','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(start),'DTEND:'+stamp(start+900000),'SUMMARY:Deneo.AI project review','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}

export function fromInquiry(r){
  const review=r.brief?.match(/^\[Review: (hire|gym|general)\]/)?.[1];
  return {...newDeal(),inquiryId:r.id,name:r.name,email:r.email,organisation:r.organisation||'',brief:r.brief,
    source:review==='hire'?'AV hire':review==='gym'?'Gym':'Website',
    next:review?'Check the requested time and reply personally':'Review brief and reply personally',due:today()};
}
