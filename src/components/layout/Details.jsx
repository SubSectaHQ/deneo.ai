import { useEffect, useId, useState } from 'react';
import { Check, Copy } from 'lucide-react';

const clock = new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', hourCycle:'h23', timeZone:'Australia/Brisbane' });
const now = () => clock.format(new Date());
export function BrisbaneTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    setTime(now());
    const timer = setInterval(() => setTime(now()), 15000);
    return () => clearInterval(timer);
  }, []);
  return <time>{time}</time>;
}

export function CopyButton({ value, label }) {
  const [state, setState] = useState('');
  useEffect(() => {
    if (!state) return;
    const timer = setTimeout(() => setState(''), 2800);
    return () => clearTimeout(timer);
  }, [state]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState('Copied'); }
    catch { setState('Select to copy'); }
  };
  return state === 'Select to copy'
    ? <input aria-label={state} className="copy-value" value={value} readOnly autoFocus onFocus={e => e.target.select()}/>
    : <button type="button" className="copy" onClick={copy} aria-live="polite">
      {state ? <Check size={15}/> : <Copy size={15}/>} {state || label}
    </button>;
}

export function Threads() {
  const id = useId().replace(/:/g,'');
  return <svg viewBox="0 0 900 400" className="threads" fill="none" aria-hidden="true" preserveAspectRatio="none">
    <defs><linearGradient id={id}>
      <stop stopColor="#007cff" stopOpacity="0"/><stop offset=".46" stopColor="#00c3ff"/>
      <stop offset=".72" stopColor="#9df7ff"/><stop offset="1" stopColor="#0080ff" stopOpacity=".32"/>
    </linearGradient></defs>
    <g stroke={'url(#'+id+')'} strokeWidth="1">
      {Array.from({length:65}, (_,i) =>
        <path key={i} d={'M-10 '+(190+i*2.6)+' C310 '+(-160+i*5.2)+' 370 '+(585-i*5.8)+' 585 '+(214-i*1.3)+' S795 '+(15+i*4.8)+' 960 '+(108+i*1.6)}/>)}
    </g>
  </svg>;
}
