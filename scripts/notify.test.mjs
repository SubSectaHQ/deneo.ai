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
