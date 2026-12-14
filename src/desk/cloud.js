// A passwordless Supabase session grants inbox access. It cannot decrypt the desk.
// Keep credentials in memory for this tab only. The server enforces the owner policy.
const base=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'');
const apikey=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const available=Boolean(base && apikey);
export function callback(){
  const hash=new URLSearchParams(location.hash.slice(1));
  const token=hash.get('access_token');
  const ticket=hash.get('desk_signin');
  if(token||hash.has('error')||hash.has('desk_signin'))history.replaceState(history.state,'',location.pathname);
  return {token,ticket,expired:hash.has('error')};
}
// Keep one-time links on our own origin. Mail scanners opening the URL do
// not redeem it: only an explicit confirmation can consume a ticket.
export async function redeem(ticket){
  const expired='This sign-in link is invalid or expired. Request a new one.';
  if(!available||!/^[-_a-zA-Z0-9]{32,256}$/.test(ticket))throw Error(expired);
  const r=await fetch(base+'/auth/v1/verify',{
    method:'POST',headers:{apikey,'Content-Type':'application/json'},
    cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000),
    body:JSON.stringify({type:'email',token_hash:ticket})
  });
  if(!r.ok)throw Error(expired);
  const result=await r.json();
  if(!result.access_token)throw Error(expired);
  return result.access_token;
}
export async function signIn(email){
  const dest=encodeURIComponent('https://www.deneo.ai/admin/desk');
  const resp=await fetch(base+'/auth/v1/otp?redirect_to='+dest,{
    method:'POST',headers:{apikey,'Content-Type':'application/json'},
    body:JSON.stringify({email:email.trim(),create_user:false}),signal:AbortSignal.timeout(15000)
  });
  if(!resp.ok)throw Error(resp.status===429?'Too many requests. Wait before trying again.':'Unable to request the sign-in link. Use the project owner address.');
}
async function api(token,path,method='GET',body){
  const r=await fetch(base+path,{
    method,headers:{apikey,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=representation'},
    cache:'no-store',body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)
  });
  if(!r.ok)throw Error(r.status===409?'The backup already exists. Reopen the desk to compare versions.':'Cannot connect. Sign in again with the owner account.');
  return r.json();
}
export async function connect(token){
  const user=await api(token,'/auth/v1/user');
  if(!user.email_confirmed_at)throw Error('Confirm the owner email first.');
  const [box,profile]=await Promise.all([
    api(token,'/rest/v1/deneo_desk?select=revision,box&limit=1'),
    api(token,'/rest/v1/deneo_supplier?select=legal_name,abn,gst,research_channel&limit=1')
  ]);
  if(!profile[0])throw Error('Only the Deneo owner can open the inbox.');
  return {token,researchChannel:profile[0].research_channel,box:box[0]?.box,revision:box[0]?.revision||0,supplier:{legalName:profile[0].legal_name,abn:profile[0].abn,tax:profile[0].gst?'standard':'none'}};
}
export async function backup(cloud,box){
  const n=cloud.revision;
  const path='/rest/v1/deneo_desk?select=revision'+(n?'&revision=eq.'+n:'');
  const result=await api(cloud.token,path,n?'PATCH':'POST',{revision:n+1,box});
  if(result?.[0]?.revision!==n+1)throw Error('A newer backup exists. Save a local copy and reopen to compare.');
  cloud.revision=n+1;cloud.box=box;
}
export const inbox=token=>api(token,'/rest/v1/inquiries?select=id,name,organisation,email,brief,created_at&order=created_at.desc&limit=100');
export async function signOut(token){
  if(token)await fetch(base+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey,Authorization:'Bearer '+token},signal:AbortSignal.timeout(5000)}).catch(()=>{});
}
