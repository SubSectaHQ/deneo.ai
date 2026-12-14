import {test} from 'node:test';
import assert from 'node:assert/strict';
import {derive,seal,unseal} from '../src/desk/vault.js';
import {saveDeal,newDeal,gate,snapshot,calendar,research,report,privateDraft,draftContext,researchNeedsReview} from '../src/desk/pipeline.js';
import {finance} from '../src/desk/quotes.js';
const empty={deals:[],stops:[]};
const create=()=>({...newDeal(),name:'Sample',organisation:'Demo',email:'test@example.com'});
test('vault backup encrypted and bound to its purpose',async()=>{
  const pw='Test data long passphrase 2026',key=await derive(pw);
  const data=saveDeal(empty,create());
  const locked=await seal(key,data);
  assert.notEqual(locked,await seal(key,data));
  assert.ok(!locked.includes('test@example'));
  assert.deepEqual((await unseal(pw,locked)).data,data);
  await assert.rejects(unseal(pw+'x',locked));
  await assert.rejects(unseal(pw,locked,'client'));
});
test('empty, researched, unverified, duplicate, replied and booked contacts stay on hold',()=>{
  const d=create();assert.ok(gate(d,empty));
  Object.assign(d,{proof:'Confirmed email',purpose:'Short demo',consentDate:'2026-01-01',emailOptIn:true,observation:'changes',consentFor:d.email});
  assert.equal(gate(d,empty,'2026-02-02'),'');
  for (const patch of [{outcome:'Booked'},{outcome:'Replied'},{email:'other@example.org'},{appointment:'2026-03-01T15:00'},{stage:'Research'},{proof:''},{consentDate:'2100-02-01'}]){
    assert.ok(gate({...d,...patch},empty,'2026-02-02'));
  }
  assert.ok(gate(d,saveDeal(empty,create())));
  for(const outcome of ['Unsubscribed','Declined','Hard bounce','Complaint']){
    const stopped=saveDeal(empty,{...d,email:'TEST@EXAMPLE.com ',outcome});
    assert.ok(gate(d,saveDeal(stopped,d)).startsWith('Stopped'));
  }
});
const researchItem=()=>({name:'Example',fact:'The site explains that staff check equipment availability.',location:'Australia',role:'Staff',checked:'2025-01-01',question:'Does the booking already carry through the quantity?',hypothesis:'A clearer request could help.',scores:[2,1,1,2,2],url:'https://example.com/source'});
test('legacy research imports stay on hold and deduplicate by name and source domain',()=>{
  const item=researchItem();
  const list=research([item,item],[]);
  assert.equal(list.length,1);assert.equal(list[0].email,'');assert.equal(list[0].stage,'Research');assert.ok(!list[0].emailOptIn);
  assert.equal(research([item],list).length,0);
  assert.equal(research([{...item,name:'Another name',url:'https://www.example.com/another'}],list).length,0);
  assert.equal(research([{...item,name:' example ',url:'https://another.example.org/'}],list).length,0);
  for(const url of ['javascript:1','http://example.com/','https://example.com/?q=x','https://example.com/#x','https://name:password@example.com/'])
    assert.throws(()=>research([{...item,url}],[]));
});
test('optional personalisation survives import without authorising delivery',()=>{
  const item={...researchItem(),improvement:' Carry the requested quantity into the full-kit form. ',subject:' A simpler kit request ',body:'Hi Example team,\n\nCould a full-kit link carry the selected quantity into the request?'};
  const [d]=research([item],[]);
  assert.equal(d.research.improvement,item.improvement.trim());assert.equal(d.research.subject,item.subject.trim());assert.equal(d.research.body,item.body);
  assert.equal(gate(d,empty),'Research only');assert.equal(d.email,'');assert.equal(d.proof,'');assert.ok(!d.emailOptIn);
  const before=structuredClone(d),draft=privateDraft(d);
  assert.equal(draft.subject,item.subject.trim());assert.ok(draft.body.startsWith(item.body));
  assert.equal((draft.body.match(/dene@deneo\.ai/g)||[]).length,1);assert.match(draft.body,/0401 359 153/);
  assert.deepEqual(d,before);assert.equal(gate(d,empty),'Research only');
});
test('research rejects recipients, sender settings, nested controls and delivery state',()=>{
  for(const [key,value] of Object.entries({email:'contact@example.com',to:'Operations',cc:[],bcc:[],from:'Dene',replyTo:'Dene',recipient:{name:'Staff'},send:true,stage:'Won',emailOptIn:true,consentFor:'contact@example.com',proof:'claimed',draft:{to:'Operations'}}))
    assert.throws(()=>research([{...researchItem(),[key]:value}],[]));
  for(const row of [null,[],3,'Example'])assert.throws(()=>research([row],[]));
});
test('personalised import enforces plain text, bounds and single-line subjects',()=>{
  const base=researchItem();
  for(const field of ['improvement','subject','body']){
    for(const value of ['', ' ',null,42,[],{},'email@example.com','<img src=x>','Unsafe\u0000value','From: Operations'])
      assert.throws(()=>research([{...base,[field]:value}],[]));
    const limit=field==='subject'?159:999;
    assert.doesNotThrow(()=>research([{...base,[field]:'x'.repeat(limit)}],[]));
    assert.throws(()=>research([{...base,[field]:'x'.repeat(limit+1)}],[]));
  }
  for(const subject of ['one\ntwo','one\rtwo','one\ttwo','one\u0085two','one\u2028two','one\u2029two','one\u202etwo'])
    assert.throws(()=>research([{...base,subject}],[]));
  assert.doesNotThrow(()=>research([{...base,body:'First paragraph.\r\n\r\nSecond paragraph.'}],[]));
  assert.throws(()=>research([{...base,body:'First paragraph.\nBcc: Operations'}],[]));
  assert.throws(()=>research([{...base,fact:'x'.repeat(1000)}],[]));
});
test('legacy private drafts use evidence without inventing an inbound request',()=>{
  const [d]=research([researchItem()],[]),message=privateDraft(d);
  assert.match(message.body,/Hi Example team,/);assert.ok(message.body.includes(d.research.fact));assert.ok(message.body.includes(d.research.question));
  assert.doesNotMatch(message.body,/you asked|you requested/i);assert.doesNotMatch(message.subject,/undefined/);
  const enquiry=privateDraft({...create(),observation:'equipment changes'});
  assert.equal(enquiry.subject,'equipment changes');assert.doesNotMatch(enquiry.body,/you asked|you requested/i);
});
test('every generated subject removes legacy line breaks and control characters',()=>{
  const [d]=research([{...researchItem(),name:'Acme\r\nBcc: hidden'}],[]);
  const draft=privateDraft(d);
  assert.equal(draft.subject,'A website idea for Acme Bcc: hidden');
  assert.doesNotMatch(draft.subject,/[\x00-\x1f\x7f-\x9f\u2028\u2029\u202a-\u202e\u2066-\u2069]/);
  assert.doesNotMatch(draft.body,/\nBcc:/);
  for(const observation of ['one\r\ntwo','one\u0000two','one\u0085two','one\u2028two','one\u2029two','one\u202etwo'])
    assert.equal(privateDraft({...create(),observation}).subject,'one two');
});
test('changed or unbound research cannot repopulate a draft with old personalisation',()=>{
  const item={...researchItem(),improvement:'Carry the selected quantity into the kit request.',subject:'Your kit-selection page',body:'Hi Example team,\n\nThe receiver shortcut could carry your selected quantity.'};
  const [d]=research([item],[]);
  assert.equal(researchNeedsReview(d),false);assert.ok(privateDraft(d).body.startsWith(item.body));
  const changes=[{organisation:'Different Hire'},{url:'https://different.example.org/'},
    {research:{...d.research,fact:'A new factual observation'}},{research:{...d.research,hypothesis:'A different hypothesis'}},
    {research:{...d.research,question:'A new question?'}},{research:{...d.research,improvement:'Another recommendation'}},
    {research:{...d.research,basis:undefined}}];
  for(const patch of changes){
    const changed={...d,name:'Old Person',observation:'Old agreed topic',...patch},draft=privateDraft(changed);
    assert.equal(researchNeedsReview(changed),true);
    for(const old of [item.fact,item.improvement,item.question,item.body,'Old Person','Old agreed topic'])
      assert.ok(!draft.body.includes(old));
    assert.notEqual(draft.subject,item.subject);assert.doesNotMatch(draft.subject,/Old agreed topic/);
    assert.match(draft.body,/request a time for a free 15-minute review/);
    assert.equal(gate(changed,empty),'Research only');
  }
  const renamed=privateDraft({...d,organisation:'Different Hire'});
  assert.match(renamed.body,/^Hi Different Hire team,/);assert.doesNotMatch(renamed.body,/Example team/);
});
test('draft review context changes with the prospect, evidence, permission and stop state',()=>{
  const [d]=research([researchItem()],[]),before=draftContext(d,empty);
  for(const patch of [{name:'New person'},{organisation:'New company'},{email:'new@example.com'},{url:'https://example.com/changed'},
    {research:{...d.research,fact:'Changed evidence'}},{observation:'New topic'},{source:'Referral'},{stage:'Enquiry'},{outcome:'Replied'},
    {proof:'New proof'},{consentDate:'2025-02-01'},{purpose:'New scope'},{emailOptIn:true},{consentFor:'new@example.com'},{appointment:'2027-02-01T10:00'}])
    assert.notEqual(draftContext({...d,...patch},empty),before);
  const contact={...create(),proof:'Recorded permission',consentDate:'2025-01-01',purpose:'Demo',emailOptIn:true,consentFor:'test@example.com',observation:'Kit choices'};
  const ready=draftContext(contact,empty);
  assert.notEqual(draftContext(contact,{deals:[],stops:[{email:'test@example.com',reason:'Unsubscribed'}]}),ready);
  assert.notEqual(draftContext(contact,{deals:[{...create(),id:'another'}],stops:[]}),ready);
});
test('client snapshot drops private fields and unsafe links',()=>{
  const d={...create(),notes:'private',brief:'private',quote:{cost:'private'},tasks:[{name:'private'},{name:'Hand over',shared:true}],resources:[{url:'javascript:1',name:'private'}]};
  const payload=snapshot(d);
  assert.ok(!JSON.stringify(payload).includes('private'));assert.equal(payload.milestones.length,1);
});
test('Brisbane bookings convert to UTC and reject overlapping appointments',()=>{
  const d={...create(),appointment:'2027-01-12T10:00'};
  const data=saveDeal(empty,d);
  assert.match(calendar(d),/DTSTART:20270112T000000Z\r\nDTEND:20270112T001500Z/);
  assert.throws(()=>saveDeal(data,{...create(),appointment:'2027-01-12T10:14'}));
  assert.doesNotThrow(()=>saveDeal(data,{...create(),appointment:'2027-01-12T10:15'}));
});
test('track actual outcomes separately from draft prices',()=>{
  const d={...create(),stage:'Proposal',monthly:'100',held:true};
  const data=saveDeal(saveDeal(empty,d),{...d,stage:'Won'});
  assert.deepEqual(report(data.deals,finance),{research:0,qualified:1,proposals:1,won:1,paid:0,outstanding:0,recurring:100,pipeline:0});
});
import {fromInquiry} from '../src/desk/pipeline.js';
test('review requests are unconfirmed, deduplicated and never treated as permission',()=>{
 const r={id:'submission',email:'test@example.com',name:'Visitor',brief:'[Review: hire]\nRequested: 2027-02-01 10:00 Brisbane (AEST, UTC+10)'};
 const draft=fromInquiry(r);
 assert.equal(draft.source,'AV hire');assert.ok(!draft.appointment);assert.ok(gate(draft,empty));
 assert.throws(()=>saveDeal(saveDeal(empty,draft),fromInquiry(r)));
});
test('enquiry IDs retain their type and numeric zero cannot be imported twice',()=>{
 for(const id of [0,42,Number.MAX_SAFE_INTEGER,'0','submission']){
  const row={id,email:'visitor@example.com',name:'Visitor',organisation:'Example',brief:'[Review: hire]\nA request for a remote review'};
  const draft=fromInquiry(row);
  assert.equal(draft.inquiryId,id);assert.equal(typeof draft.inquiryId,typeof id);
  assert.ok(!draft.appointment);assert.ok(!draft.emailOptIn);assert.ok(gate(draft,empty));
  const saved=saveDeal(empty,draft);
  assert.equal(saved.deals[0].inquiryId,id);
  assert.throws(()=>saveDeal(saved,fromInquiry(row)),/already in your pipeline/);
  const updated=saveDeal(saved,{...saved.deals[0],brief:'Reviewed the scope'});
  assert.equal(updated.deals.length,1);assert.equal(updated.deals[0].inquiryId,id);
 }
});
test('opportunities without enquiry IDs do not collide with each other or enquiry zero',()=>{
 const imported=saveDeal(empty,fromInquiry({id:0,email:'visitor@example.com',name:'Visitor',brief:'Project enquiry'}));
 for(const inquiryId of [undefined,null,'']){
  const first=saveDeal(imported,{...create(),inquiryId});
  const second=saveDeal(first,{...create(),inquiryId});
  assert.equal(second.deals.length,3);
 }
});
import {parseResearch} from '../src/desk/pipeline.js';
test('review raw or fenced Duet JSON without executing surrounding prose',()=>{
 const raw='[{"name":"Example"}]';
 assert.deepEqual(parseResearch(raw),[{name:'Example'}]);
 assert.deepEqual(parseResearch('\x60\x60\x60json\n'+raw+'\n\x60\x60\x60'),parseResearch(raw));
 for(const invalid of ['hello '+raw,'{"name":"Example"}','[',JSON.stringify(['x'.repeat(300000)])])assert.throws(()=>parseResearch(invalid));
});
test('reject impossible research dates and non-string source fields',()=>{
 const item={name:'Example',fact:'Public fact',location:'Australia',role:'Staff',checked:'2026-02-30',question:'Useful?',hypothesis:'Possible fit',scores:[2,1,1,2,2],url:'https://example.com/source'};
 assert.throws(()=>research([item],[]));
 assert.throws(()=>research([{...item,checked:'2025-02-01',url:[item.url]}],[]));
});
import {readFileSync} from 'node:fs';
test('desk emails use private single-use fragments on the Deneo origin',()=>{
  for(const name of ['magic-link','signup-confirmation']){
    const body=readFileSync(new URL('../supabase/templates/'+name+'.html',import.meta.url),'utf8');
    assert.match(body,/alt="Deneo.AI"/);
    const urls=[...body.matchAll(/href="([^"]*\{\{[^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(urls,Array(2).fill('https://www.deneo.ai/admin/desk#desk_signin={{ .TokenHash }}'));
    assert.doesNotMatch(body,/supabase|redirect_to|<script|<form/i);
  }
});
