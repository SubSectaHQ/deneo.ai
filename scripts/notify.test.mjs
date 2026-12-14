import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/notify-inquiry.js';
test('notifications validate fields, use fixed recipient, deduplicate retries and redact errors',async t=>{
  const fake='local-test';
  process.env.RESEND_API_KEY=fake;
  const messages=[];
  t.mock.method(globalThis,'fetch',async (url,init)=>{
    messages.push(init);return new Response('private provider detail',{status:503});
  });
  const req={method:'POST',headers:{origin:'https://www.deneo.ai','content-type':'application/json'},body:{name:'Demo',email:'demo@example.com',brief:'Test only',projectType:'other'}};
  const res={status(n){this.code=n;return this},json(o){this.data=o}};
  await handler({...req,body:{...req.body,email:'invalid'}},res);
  assert.equal(res.code,400);
  await handler({...req,headers:{...req.headers,origin:'https://example.net'}},res);
  assert.equal(res.code,403);assert.equal(messages.length,0);
  await handler(req,res);await handler(req,res);
  assert.deepEqual(res.data,{ok:false});assert.equal(res.code,503);
  assert.equal(messages[0].headers['Idempotency-Key'],messages[1].headers['Idempotency-Key']);
  assert.notEqual(JSON.parse(messages[0].body).to[0],req.body.email);
  for(let i=0;i<4;i++)await handler(req,res);
  assert.equal(res.code,429);
});

function setup(t, ip) {
  const saved = {...process.env};
  process.env.RESEND_API_KEY='test-key-only';
  t.after(()=>{
    for (const key of ['CONTACT_FROM','RESEND_API_KEY']) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key]=saved[key];
    }
  });
  const delivered=[];
  t.mock.method(globalThis,'fetch',async (url,init)=>{
    delivered.push(JSON.parse(init.body));
    return new Response('{}',{status:200});
  });
  return async (brief,extras={})=>{
    const req={method:'POST',headers:{origin:'https://www.deneo.ai','content-type':'application/json','x-real-ip':ip},
      body:{name:'Alex',email:'demo+owner@example.com',projectType:'other',brief,...extras}};
    const res={status(n){this.code=n;return this},json(data){this.data=data}};
    await handler(req,res);
    assert.equal(res.code,200);
    assert.deepEqual(res.data,{ok:true});
    assert.equal(delivered.length,1);
    return delivered.pop();
  };
}

test('quote alerts use verified sender, owner-only CTA, escaped client data and plain text',async t=>{
  const send=setup(t,'192.0.2.1');
  process.env.CONTACT_FROM='Old <onboarding@resend.dev>';
  const msg=await send('Hi & thanks\n<script>alert(1)</script>',{name:'Jo <img>',organisation:'A & B',projectType:'automation'});
  assert.equal(msg.from,'Deneo.AI <desk@send.deneo.ai>');
  assert.equal(msg.reply_to,'demo+owner@example.com');
  assert.equal(msg.to.length,1);
  assert.notEqual(msg.to[0],msg.reply_to);
  assert.match(msg.subject,/Project quote request/);
  assert.match(msg.html,/Jo &lt;img&gt;.*A &amp; B/);
  assert.match(msg.html,/thanks<br>&lt;script&gt;/);
  assert.doesNotMatch(msg.html,/<script>|test-key-only|unconfirmed/);
  assert.match(msg.html,/https:\/\/www\.deneo\.ai\/deneo-wordmark\.webp" alt="Deneo.AI" width="142"/);
  assert.match(msg.html,/href="https:\/\/www\.deneo\.ai\/admin\/desk"/);
  assert.match(msg.text,/Hi & thanks\n<script>/);
  assert.ok(msg.text.endsWith('https://www.deneo.ai/admin/desk'));
  process.env.CONTACT_FROM='Deneo.AI <notifications@send.deneo.ai>';
  assert.equal((await send('Brief')).from,process.env.CONTACT_FROM);
  process.env.CONTACT_FROM='hello@deneo.ai';
  assert.equal((await send('Brief')).from,'hello@deneo.ai');
  process.env.CONTACT_FROM='hello@deneo.ai.example.com';
  assert.equal((await send('Brief')).from,'Deneo.AI <desk@send.deneo.ai>');
});

test('form prefixes identify provisional consultations only when the full request is valid',async t=>{
  const send=setup(t,'192.0.2.2');
  const brief=category=>'[Review: '+category+']\nRequested: 2027-02-01 15:15 Brisbane (AEST, UTC+10)\n\nCheck <gear>.';
  for (const [code,label] of [['hire','AV hire'],['gym','Gym systems'],['general','Business systems']]) {
    const m=await send(brief(code));
    assert.match(m.subject,/15-minute review request/);
    for (const part of [m.html,m.text]) {
      assert.ok(part.includes(label));
      assert.ok(part.includes('2027-02-01 15:15 Brisbane (AEST, UTC+10)'));
      assert.ok(part.includes('Time unconfirmed'));
      assert.ok(!part.includes('[Review:'));
    }
    assert.ok(m.html.includes('Check &lt;gear&gt;.'));
  }
  for(const bad of [brief('unknown'),brief('hire').replace('02-01','02-30'),'Intro '+brief('gym')]){
    const m=await send(bad);
    assert.match(m.subject,/Project quote request/);
    assert.ok(m.text.includes(bad));
  }
});
