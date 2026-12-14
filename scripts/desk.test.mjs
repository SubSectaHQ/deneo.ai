import {test} from 'node:test';
import assert from 'node:assert/strict';
import {derive,seal,unseal} from '../src/desk/vault.js';
import {saveDeal,newDeal,gate,snapshot,calendar,research,report} from '../src/desk/pipeline.js';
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
test('source import rejects bad URLs, strips personal fields, deduplicates',()=>{
  const item={name:'Example',fact:'Public fact',location:'Australia',role:'Staff',checked:'2025-01-01',question:'Is this useful?',hypothesis:'Possible fit',scores:[2,1,1,2,2],url:'https://example.com/source',email:'bad@example.com',stage:'Won',emailOptIn:true};
  const list=research([item,item],[]);
  assert.equal(list.length,1);assert.equal(list[0].email,'');assert.equal(list[0].stage,'Research');assert.ok(!list[0].emailOptIn);
  assert.equal(research([item],list).length,0);assert.throws(()=>research([{...item,url:'javascript:1'}],[]));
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
