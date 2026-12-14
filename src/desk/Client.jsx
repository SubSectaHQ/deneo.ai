import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Circle, FileText, Lock, Mail, Paperclip, ShieldCheck,
} from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { validSource } from './pipeline.js';
import { unseal } from './vault.js';
import './client.css';

const support = 'dene@deneo.ai';
const isText = value => typeof value === 'string';
const hasText = value => isText(value) && !!value.trim();

// An encrypted file can still contain malformed or untrusted data. Only render
// strings and booleans in the public snapshot shape, never arbitrary objects.
function isUpdate(value) {
  return hasText(value?.project) && isText(value.updated) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.updated) && Number.isFinite(Date.parse(value.updated)) &&
    isText(value.status) && isText(value.decision) &&
    Array.isArray(value.milestones) && value.milestones.length <= 5000 &&
    value.milestones.every(item => hasText(item?.name) && typeof item.done === 'boolean') &&
    Array.isArray(value.resources) && value.resources.length <= 5000 &&
    value.resources.every(item => isText(item?.url) && (item.name == null || isText(item.name)));
}

// No project text, URLs or passphrases are copied from the file to a mail app.
function DraftLink({ title, prompt, children }) {
  const body = 'Hi Dene,\r\n\r\nProject and update date: \r\n\r\n' + prompt + '\r\n';
  return (
    <a className="dcl-action" href={'mailto:' + support + '?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body)}>
      {children}<ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export function ProjectView({ data }) {
  if (!isUpdate(data)) {
    return <p className="dcl-issue" role="status">Add a project name and check the shared milestones to preview this update.</p>;
  }
  const { project, updated, milestones, status, decision } = data;
  const date = new Date(updated).toLocaleDateString('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
  const complete = milestones.filter(item => item.done).length;
  const resources = data.resources.filter(item => validSource(item.url));
  return (
    <article className="dcl-project" aria-label="Project update">
      <header className="dcl-summary">
        <p className="dcl-label">Project update <time dateTime={updated}>{date}</time></p>
        <h2>{project}</h2>
        {hasText(status) && <p className="dcl-story">{status}</p>}
      </header>

      {hasText(decision) && (
        <section className="dcl-review">
          <h3>For your review</h3>
          <p className="dcl-story">{decision}</p>
          <DraftLink title="Project approval" prompt="The specific item and version I approve are: ">Draft an approval email</DraftLink>
          <p className="dcl-small">Specify the item and version in your email. Opening a draft does not approve anything. Review it and send it to Dene.</p>
        </section>
      )}

      {milestones.length > 0 && (
        <section>
          <div className="dcl-count">
            <h3>Milestones</h3>
            <span>{complete} of {milestones.length} complete</span>
          </div>
          <progress value={complete} max={milestones.length} aria-label="Completed milestones" />
          <ul>
            {milestones.map((item, index) => (
              <li key={index}>
                {item.done ? <CheckCircle2 className="dcl-done" size={18} aria-hidden="true" /> : <Circle size={18} aria-hidden="true" />}
                <span>{item.name}</span>
                <small>{item.done ? 'Complete' : 'Open'}</small>
              </li>
            ))}
          </ul>
        </section>
      )}

      {resources.length > 0 && (
        <section>
          <h3>Project links</h3>
          <ul>
            {resources.map(({ name, url }, index) => {
              const target = new URL(url);
              return (
                <li key={index}>
                  <a className="dcl-resource" href={target.href} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                    <FileText size={18} aria-hidden="true" />
                    <span>{hasText(name) ? name : 'Shared resource'}<small>{target.host}</small></span>
                    <ArrowUpRight size={17} aria-label="Opens in a new tab" />
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section>
        <h3>Reply to Dene</h3>
        <p className="dcl-small">Each option opens a draft. Add the project name and date, then send from your email app. You can also write to {support}.</p>
        <div className="dcl-actions">
          <DraftLink title="Project feedback" prompt="My feedback: ">Give feedback</DraftLink>
          <DraftLink title="Change request" prompt="What I'd like to change and why: ">Request a change</DraftLink>
          <DraftLink title="Project support" prompt="What happened, when, and who it affects: ">Get support</DraftLink>
        </div>
      </section>
    </article>
  );
}

function OpenUpdate({ onOpen }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const file = useRef(null);
  const password = useRef(null);
  const supported = !!globalThis.crypto?.subtle;

  async function open(event) {
    event.preventDefault();
    const input = file.current.files?.[0];
    if (!input || busy || !supported) return;
    if (!input.size || input.size > 8000000 || !/\.json$/i.test(input.name)) {
      setError('Choose a Deneo project update file ending in .json, up to 8 MB.');
      return;
    }
    setBusy(true);
    setError('');
    const pass = password.current.value;
    password.current.value = '';
    try {
      const { data } = await unseal(pass, await input.text(), 'client');
      if (!isUpdate(data)) throw new Error();
      onOpen(data);
    } catch {
      setError('This update could not be opened. Check the file and passphrase or ask Dene for a new copy.');
      setBusy(false);
    }
  }

  return (
    <div className="dcl-unlock">
      <div className="dcl-intro">
        <p className="dcl-label"><Lock size={15} aria-hidden="true" />Private project update</p>
        <h1>Open your update</h1>
        <p>Choose the file Dene sent you and enter the passphrase you received separately.</p>
      </div>
      <form onSubmit={open} autoComplete="off" aria-busy={busy}>
        <label>
          <span><Paperclip size={16} aria-hidden="true" />Update file (.json)</span>
          <input type="file" ref={file} accept=".json,application/json" required disabled={busy || !supported} onChange={() => setError('')} />
        </label>
        <label>
          <span><Lock size={16} aria-hidden="true" />Passphrase</span>
          <input type="password" ref={password} autoComplete="off" autoCapitalize="none" spellCheck={false} required disabled={busy || !supported} />
        </label>
        {(!supported || error) && <p className="dcl-issue" role="alert">{supported ? error : 'Open this page in an up-to-date browser over HTTPS to read an encrypted file.'}</p>}
        <button type="submit" disabled={busy || !supported}>
          {busy ? 'Opening…' : 'Open update'}<ArrowRight size={19} aria-hidden="true" />
        </button>
        <p className="dcl-small"><ShieldCheck size={18} aria-hidden="true" />The file opens on this device. Your file and passphrase stay in your browser.</p>
      </form>
    </div>
  );
}

export default function Client() {
  useSeo('/client');
  const [data, setData] = useState(null);
  const close = useRef(null);

  useEffect(() => {
    document.title = "Project update — DENEO.AI";
    const lock = () => setData(null);
    window.addEventListener('pagehide', lock);
    return () => window.removeEventListener('pagehide', lock);
  }, []);

  useEffect(() => {
    if (data) close.current?.focus();
  }, [data]);

  return (
    <main className="dcl-shell">
      <div className="dcl-frame">
        <div className="dcl-bar">
          <img src="/deneo-wordmark.webp" width="142" height="23" alt="Deneo.AI" />
          {data
            ? <button ref={close} type="button" onClick={() => setData(null)}><Lock size={15} aria-hidden="true" />Close update</button>
            : <a href={'mailto:' + support}><Mail size={16} aria-hidden="true" />Contact Dene</a>}
        </div>
        {data ? (
          <>
            <h1 className="dcl-hidden">Your project</h1>
            <ProjectView data={data} />
            <p className="dcl-small dcl-footer">This copy reflects the date shown. Close the update before leaving a shared device.</p>
          </>
        ) : <OpenUpdate onOpen={setData} />}
      </div>
    </main>
  );
}
