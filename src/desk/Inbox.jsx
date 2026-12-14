import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CalendarDays, CheckCircle2, ChevronRight, EyeOff, Inbox as InboxIcon, RefreshCw, Search } from 'lucide-react';
import { inbox } from './cloud';
import { fromInquiry } from './pipeline';
import './finance.css';

const FILTERS = ['Unimported', 'All', 'Imported'];
const strings = ['name', 'organisation', 'email', 'brief', 'created_at'];
const validId = value => (typeof value === 'string' && value.trim().length > 0) ||
  (Number.isSafeInteger(value) && value >= 0);
const titleOf = row => row.organisation || row.name || 'Website enquiry';
const reviewOf = row => row.brief.match(/^\[Review: (hire|gym|general)\]/)?.[1];
const sourceOf = row => ({ hire: 'AV hire review', gym: 'Gym review', general: 'Website review' })[reviewOf(row)] || 'Website enquiry';

function received(value, withTime = false) {
  const date = new Date(value);
  if (!value || !Number.isFinite(date.getTime())) return 'Date unavailable';
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Australia/Brisbane',
    ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}),
  }).format(date);
}

function readRows(result) {
  if (!Array.isArray(result) || result.some(row => !row || !validId(row.id) ||
    strings.some(key => row[key] != null && typeof row[key] !== 'string'))) {
    throw Error('Invalid enquiry response');
  }
  const seen = new Set();
  return result.filter(row => {
    if (seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  }).map(row => Object.fromEntries([
    ['id', row.id], ...strings.map(key => [key, row[key] || '']),
  ]));
}

export default function Inbox({ cloud, deals = [], edit, onCount, onOpenDeal }) {
  const [rows, setRows] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('Unimported');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [checkedAt, setCheckedAt] = useState('');
  const request = useRef(0);
  const active = useRef(true);
  const loadingRef = useRef(false);
  const selectedNeedsFocus = useRef(false);
  const detailHeading = useRef(null);
  const checkButton = useRef(null);
  const token = cloud?.token || '';
  const latestToken = useRef(token);
  latestToken.current = token;

  const imported = useMemo(() => new Map(deals.filter(deal => validId(deal.inquiryId)).map(deal => [deal.inquiryId, deal])), [deals]);
  const pending = rows?.filter(row => !imported.has(row.id)).length ?? null;
  const visible = useMemo(() => (rows || []).filter(row =>
    (filter === 'All' || (filter === 'Imported' ? imported.has(row.id) : !imported.has(row.id))) &&
    [row.name, row.organisation, row.email, row.brief].join(' ').toLocaleLowerCase('en-AU').includes(query.trim().toLocaleLowerCase('en-AU'))
  ), [rows, filter, query, imported]);
  const selected = visible.find(row => row.id === selectedId) || null;
  const existing = selected ? imported.get(selected.id) : null;
  const counts = { All: rows?.length || 0, Unimported: pending || 0, Imported: (rows?.length || 0) - (pending || 0) };

  useEffect(() => {
    active.current = true;
    return () => { active.current = false; request.current += 1; loadingRef.current = false; };
  }, []);

  useEffect(() => {
    request.current += 1; loadingRef.current = false;
    setLoading(false); setRows(null); setError(''); setSelectedId(null); setCheckedAt('');
  }, [token]);

  useEffect(() => { onCount?.(pending); }, [pending, onCount]);
  useEffect(() => () => { onCount?.(null); }, [onCount]);

  useEffect(() => {
    if (!visible.some(row => row.id === selectedId)) setSelectedId(visible[0]?.id ?? null);
  }, [visible, selectedId]);

  useEffect(() => {
    if (selectedNeedsFocus.current && selectedId != null) {
      detailHeading.current?.focus();
      selectedNeedsFocus.current = false;
    }
  }, [selectedId]);

  async function load() {
    if (!token || loadingRef.current) return;
    const thisRequest = ++request.current;
    loadingRef.current = true; setLoading(true); setError('');
    try {
      const result = readRows(await inbox(token));
      if (!active.current || thisRequest !== request.current || latestToken.current !== token) return;
      setRows(result);
      setCheckedAt(new Date().toISOString());
    } catch {
      if (active.current && thisRequest === request.current && latestToken.current === token) {
        setError('Could not load website enquiries. Check the owner connection and try again.');
      }
    } finally {
      if (active.current && thisRequest === request.current && latestToken.current === token) {
        loadingRef.current = false; setLoading(false);
      }
    }
  }

  function hide() {
    request.current += 1; loadingRef.current = false;
    setRows(null); setLoading(false); setError(''); setSelectedId(null); setCheckedAt(''); setQuery('');
    selectedNeedsFocus.current = false;
    checkButton.current?.focus();
  }

  function select(id) {
    if (selectedId === id) { detailHeading.current?.focus(); return; }
    selectedNeedsFocus.current = true;
    setSelectedId(id);
  }

  function review(row) {
    const current = deals.find(deal => deal.inquiryId === row.id);
    if (current) {
      if (onOpenDeal) onOpenDeal(current.id, 'Details');
      else edit(current);
      return;
    }
    edit(fromInquiry(row));
  }

  return <section className="inbox-page" aria-labelledby="inbox-heading">
    <div className="inbox-head">
      <div><p className="fin-kicker">Live website enquiries</p><h2 id="inbox-heading">Your next conversation</h2>
        <p>Review the request, understand the work and bring it into your pipeline.</p></div>
      <div className="row-actions">
        <button type="button" ref={checkButton} onClick={load} disabled={loading || !token}>
          <RefreshCw size={17} className={loading ? 'inbox-spinning' : ''} aria-hidden="true" />
          {loading ? 'Checking…' : rows ? 'Refresh inbox' : 'Check website enquiries'}
        </button>
        {(rows || loading) && <button type="button" className="secondary" onClick={hide}><EyeOff size={17} aria-hidden="true" /> Hide enquiries</button>}
      </div>
    </div>

    {!token && <div className="inbox-connection"><InboxIcon size={20} aria-hidden="true" />
      <p>Connect the owner account to check enquiries from deneo.ai. Your saved opportunities remain available in Pipeline.</p></div>}
    {error && <p role="alert">{error}{rows && ' The previous results are still shown below.'}</p>}

    {rows === null ? <div className="desk-card inbox-idle" aria-live="polite">
      <span className="fin-empty-icon"><InboxIcon size={25} aria-hidden="true" /></span>
      <h3>{loading ? 'Checking for new requests' : 'Check when you’re ready'}</h3>
      <p>{loading ? 'Loading the latest enquiries from your website.' : 'Load the latest website submissions to review them here. Enquiries are added to the pipeline only when you save an opportunity.'}</p>
      <div className="inbox-process"><span>1 · Read the brief</span><ChevronRight size={15} aria-hidden="true" /><span>2 · Review the opportunity</span><ChevronRight size={15} aria-hidden="true" /><span>3 · Save and follow up</span></div>
    </div> : <>
      <div className="inbox-summary">
        <div><strong>{pending}</strong><span>unimported</span></div>
        <div><strong>{rows.length - pending}</strong><span>already in Pipeline</span></div>
        <p><span>{pending} unimported among the latest {rows.length} submissions.</span>
          <small>Last checked {received(checkedAt, true)} · Brisbane time{rows.length === 100 ? ' · Latest 100 only' : ''}</small>
        </p>
      </div>

      <div className="inbox-tools">
        <div className="inbox-filters" role="group" aria-label="Filter enquiries">
          {FILTERS.map(value => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {value}<span>{counts[value]}</span>
          </button>)}
        </div>
        <label className="fin-search"><span className="fin-sr-only">Search enquiries</span><span className="fin-search-control">
          <Search size={17} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search names, businesses or briefs" />
        </span></label>
      </div>

      {!visible.length ? <div className="desk-card inbox-idle">
        <span className="fin-empty-icon"><CheckCircle2 size={25} aria-hidden="true" /></span>
        <h3>{!rows.length ? 'No website enquiries yet' : filter === 'Unimported' && !query ? 'Every loaded enquiry is in the pipeline' : 'No enquiries match this view'}</h3>
        <p>{!rows.length ? 'New website submissions will appear when you check again.' : filter === 'Unimported' && !query ? 'Switch to All or Imported to reopen an existing opportunity.' : 'Try a different filter or search.'}</p>
        {(query || filter !== 'All') && rows.length > 0 && <button type="button" className="secondary" onClick={() => { setFilter('All'); setQuery(''); }}>Show all loaded enquiries</button>}
      </div> : <div className="inbox-layout" aria-busy={loading}>
        <div className="inbox-list" role="list" aria-label="Website enquiries">
          {visible.map(row => <div role="listitem" key={row.id}>
            <button type="button" className="inbox-item" aria-pressed={selectedId === row.id} aria-controls="inbox-detail" onClick={() => select(row.id)}>
              <span className="inbox-item-top"><span className="inbox-source">{sourceOf(row)}</span>
                <span className={'inbox-import-state' + (imported.has(row.id) ? ' inbox-import-state--saved' : '')}>{imported.has(row.id) ? 'Imported' : 'To review'}</span></span>
              <strong>{titleOf(row)}</strong><span className="inbox-item-person">{row.organisation && row.name ? row.name + ' · ' : ''}{row.email || 'Email not supplied'}</span>
              <span className="inbox-item-brief">{row.brief || 'No written brief supplied.'}</span>
              <span className="inbox-item-foot"><time dateTime={row.created_at || undefined}>{received(row.created_at)}</time><ChevronRight size={16} aria-hidden="true" /></span>
            </button>
          </div>)}
        </div>

        <article id="inbox-detail" className="desk-card inbox-detail">
          {selected ? <>
            <div className="inbox-detail-head"><div><span className="inbox-source">{sourceOf(selected)}</span>
              <h3 ref={detailHeading} tabIndex={-1}>{titleOf(selected)}</h3></div>
              {existing && <span className="inbox-import-state inbox-import-state--saved"><CheckCircle2 size={14} aria-hidden="true" /> Saved in Pipeline</span>}
            </div>
            <dl className="inbox-metadata">
              <div><dt>Contact</dt><dd>{selected.name || 'Not supplied'}</dd></div>
              <div><dt>Email</dt><dd>{selected.email || 'Not supplied'}</dd></div>
              <div><dt>Received</dt><dd><time dateTime={selected.created_at || undefined}>{received(selected.created_at, true)}</time><small>Brisbane time</small></dd></div>
              <div><dt>Review state</dt><dd>{existing ? 'Imported · ' + (existing.stage || 'Opportunity') : 'Not yet saved to the pipeline'}</dd></div>
            </dl>
            <section className="inbox-brief" aria-label="Submitted brief"><h4>What they’re looking for</h4><p>{selected.brief || 'No written brief supplied. Review the contact details before saving.'}</p></section>
            {reviewOf(selected) && <div className="inbox-review-note"><CalendarDays size={19} aria-hidden="true" /><p>Any requested time is provisional. Dene personally confirms the free 15-minute remote review.</p></div>}
            <div className="inbox-next">
              <h4>{existing ? 'Continue the conversation' : 'Turn the brief into an opportunity'}</h4>
              <p>{existing ? 'Open the existing record to review its next action and notes.' : 'Check the contact, scope and next action in the opportunity editor, then save it.'}</p>
              <button type="button" onClick={() => review(selected)}>{existing ? 'Open saved opportunity' : 'Review as opportunity'} <ArrowUpRight size={17} aria-hidden="true" /></button>
              <small>{existing ? 'The original website submission is preserved.' : 'This opens an unsaved draft. Nothing is imported until you save it.'}</small>
            </div>
            <p className="inbox-permission">Reply to the request personally. This enquiry does not give permission for separate marketing.</p>
          </> : <p className="muted">Choose an enquiry to see its brief.</p>}
        </article>
      </div>}
    </>}
  </section>;
}
