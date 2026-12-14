// No passphrase, plaintext or client record goes to localStorage, the URL or telemetry.
export const vaultKey = 'deneo.desk.v1';
const encoder = new TextEncoder();
const bytes = str => Uint8Array.from(atob(str), c=>c.charCodeAt(0));
function base64(array) {
  let s = '';
  for(let i=0;i<array.length;i+=8192) s += String.fromCharCode(...array.subarray(i,i+8192));
  return btoa(s);
}
export async function derive(pass, salt = crypto.getRandomValues(new Uint8Array(16))) {
  if(pass.trim().length < 14) throw Error('Use at least 14 characters. A long, unique passphrase is best.');
  const material = await crypto.subtle.importKey('raw',encoder.encode(pass),'PBKDF2',false,['deriveKey']);
  const key = await crypto.subtle.deriveKey({name:'PBKDF2',iterations:600000,hash:'SHA-256',salt},material,
    {name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  return {key,salt:base64(salt)};
}
export async function seal(session, data, kind='desk') {
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const payload = await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode('deneo-1-'+kind)},
    session.key, encoder.encode(JSON.stringify(data)));
  return JSON.stringify({version:1,kind,salt:session.salt,iv:base64(iv),body:base64(new Uint8Array(payload))});
}
export async function unseal(pass, text, kind='desk') {
  try {
    if(text.length>8000000) throw Error();
    const box=JSON.parse(text);
    if(box.version!==1 || box.kind!==kind || bytes(box.salt).length!==16 || bytes(box.iv).length!==12) throw Error();
    const session = await derive(pass,bytes(box.salt));
    const payload = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(box.iv),additionalData:encoder.encode('deneo-1-'+kind)},session.key,bytes(box.body));
    const data=JSON.parse(new TextDecoder().decode(payload));
    if(kind==='desk' && (!Array.isArray(data.deals)||!Array.isArray(data.stops))) throw Error();
    return {session,data};
  } catch { throw Error('Could not open this file. Check the file type and passphrase.'); }
}
export function download(text,name,type='application/json') {
  const url=URL.createObjectURL(new Blob([text],{type}));
  const a=document.createElement('a');
  a.href=url; a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
export async function persist(session,data) {
  const next = await seal(session,data);
  const write=()=>{
    if(localStorage.getItem(vaultKey)!==session.previous) throw Error('Records changed in another tab. Lock and reopen to get the latest copy.');
    try {localStorage.setItem(vaultKey,next);}
    catch {throw Error('Storage full or unavailable. Back up the saved version before changing devices.');}
    session.previous=next;
  };
  if(navigator.locks) await navigator.locks.request(vaultKey,write); else write();
}
