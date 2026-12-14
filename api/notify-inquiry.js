import {createHash} from 'node:crypto';

// The stored enquiry remains available in the owner's inbox if the alert fails.
// Back off bursts per runtime, with a hard cap on the number of in-memory entries.
const recent = new Map();
function limited(req){
  const ip=req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
  const now=Date.now();
  const bucket=recent.get(ip);
  if(bucket && now-bucket.start<60000) return ++bucket.n>6;
  if(recent.size>=2000)recent.delete(recent.keys().next().value);
  recent.set(ip,{start:now,n:1});return false;
}

const TO = process.env.CONTACT_TO || 'deneop24@gmail.com';
const DESK = 'https://www.deneo.ai/admin/desk';
function sender() {
  const configured = (process.env.CONTACT_FROM || '').trim();
  const address = configured.match(/^[\w. -]+<([^<>]+)>$/)?.[1] || configured;
  return /^[\w.+-]+@(?:[a-z0-9-]+\.)*deneo\.ai$/i.test(address)
    ? configured : 'Deneo.AI <desk@send.deneo.ai>';
}

const TYPE_LABELS = {
  event_tech: 'Events & ticketing',
  automation: 'Software, SMS & email automation',
  ai_system: 'Custom AI integrations',
  other: 'Website, app or other',
};
const REVIEW_LABELS = { hire: 'AV hire', gym: 'Gym systems', general: 'Business systems' };

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Recognise only the complete header produced by PremiumContactForm. The
// requested time is a preference, never a booking or proof of availability.
function reviewRequest(projectType, brief) {
  if (projectType !== 'other') return null;
  const match = /^\[Review: (hire|gym|general)\]\r?\nRequested: (\d{4}-\d\d-\d\d) (\d\d:\d\d) Brisbane \(AEST, UTC\+10\)\r?\n\r?\n/.exec(brief);
  if (!match) return null;
  const [header, category, day, time] = match;
  const stamp = day + 'T' + time;
  const ms = Date.parse(stamp + ':00Z');
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0,16) !== stamp) return null;
  return {label:REVIEW_LABELS[category], when:day+' '+time+' Brisbane (AEST, UTC+10)', brief:brief.slice(header.length)};
}

function notification({name,email,organisation,projectType,brief}) {
  const review = reviewRequest(projectType, brief);
  const title = review ? '15-minute review request' : 'Project quote request';
  const category = review?.label ?? TYPE_LABELS[projectType];
  const detail = review?.brief ?? brief;
  const next = review ? 'Time unconfirmed. Reply to confirm or suggest another time.'
    : 'Review the brief and reply with any questions before quoting.';
  const subject = `Deneo.AI · ${title} — ${name}${organisation ? ' ('+organisation+')' : ''}`;
  const text = [
    title, category, '', name, ...(organisation ? [organisation] : []), email, '',
    ...(review ? ['Requested time · '+review.when] : []), next, '',
    'Client brief', detail, '', 'Open your business desk', DESK,
  ].join('\n');
  const label = 'font-size:11px;line-height:18px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:#156571';
  const html = `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
    <body style="margin:0;padding:0;background:#eef4f6">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef4f6"><tr><td align="center" style="padding:22px 10px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:560px;font:15px/1.55 Arial,Helvetica,sans-serif;color:#112832;text-align:left;overflow-wrap:anywhere;word-break:break-word">
      <tr><td bgcolor="#071119" style="padding:22px 24px;border-bottom:3px solid #00ebf0">
        <img src="https://www.deneo.ai/deneo-wordmark.webp" alt="Deneo.AI" width="142" style="display:block;width:142px;max-width:100%;height:auto;color:#fff;border:0">
      </td></tr>
      <tr><td style="padding:24px">
        <div style="${label}">${esc(category)}</div>
        <h1 style="font-size:25px;line-height:1.2;letter-spacing:-.65px;margin:6px 0 17px">${title}</h1>
        <b>${esc(name)}</b>${organisation ? ' · '+esc(organisation) : ''}<br>
        <a href="mailto:${esc(email)}" style="color:#006875">${esc(email)}</a>
      </td></tr>
      <tr><td bgcolor="#e9fafb" style="padding:14px 24px;color:#164954">
        ${review ? '<div style="'+label+'">Requested time</div><b>'+review.when+'</b><br>' : ''}${next}
      </td></tr>
      <tr><td style="padding:24px">
        <div style="${label};margin-bottom:8px">Client brief</div>
        <div style="line-height:1.6">${esc(detail).replace(/\r\n?|\n/g,'<br>')}</div>
      </td></tr>
      <tr><td style="padding:0 24px 26px">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#071119" style="border-radius:6px">
          <a href="${DESK}" style="display:inline-block;padding:13px 18px;color:#61f6fa;font:bold 14px Arial,Helvetica,sans-serif;text-decoration:none">Open business desk</a>
        </td></tr></table>
      </td></tr>
    </table></td></tr></table></body></html>`;
  return {subject, text, html};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, reason: 'method-not-allowed' });
  }

  if (!/^application\/json(?:;|$)/i.test(req.headers?.['content-type']||''))return res.status(415).json({ok:false});
  if (req.headers?.origin && !['https://www.deneo.ai','https://deneo.ai'].includes(req.headers.origin))return res.status(403).json({ok:false});
  if (limited(req))return res.status(429).json({ok:false});
  if (!process.env.RESEND_API_KEY) {
    // Not an error: the enquiry is already stored. Say so plainly so the cause is
    // obvious in the logs rather than looking like a silent failure.
    return res.status(200).json({ ok: false, reason: 'no-mail-provider-configured' });
  }

  const { name, email, organisation, projectType, brief } = req.body ?? {};
  if (![name,email,brief].every(v=>typeof v==='string'&&v.trim()) ||
      name.length>120 || email.length>200 || brief.length>5000 ||
      (organisation!=null && (typeof organisation!=='string'||organisation.length>200)) ||
      /[\r\n]/.test(name+(organisation||'')) || !/^[^\s@<>",;?]+@[^\s@<>",;?]+\.[^\s@<>",;?]+$/.test(email) ||
      typeof projectType!=='string'||!Object.hasOwn(TYPE_LABELS,projectType)) {
    return res.status(400).json({ ok: false, reason: 'missing-fields' });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(6500),
      headers: {
        'Idempotency-Key': 'inquiry/'+createHash('sha256').update(JSON.stringify([name,email,organisation||'',projectType,brief])).digest('hex'),
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender(),
        to: [TO],
        // Replying goes straight back to the person who wrote in, not to the site.
        reply_to: email,
        ...notification({name,email,organisation,projectType,brief}),
      }),
    });

    if (!r.ok) {
      console.error('Owner notification failed',r.status);
      return res.status(r.status===429||r.status>=500?503:200).json({ok:false});
    }
    return res.status(200).json({ok:true});
  } catch {
    console.error('Owner notification unavailable');
    return res.status(503).json({ok:false});
  }
}
