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
const FROM = process.env.CONTACT_FROM || 'DENEO.AI <onboarding@resend.dev>';

const TYPE_LABELS = {
  event_tech: 'Ticketing, door access, live event operations',
  automation: 'Automation and internal tooling',
  ai_system: 'An AI-assisted system',
  other: 'Something else',
};

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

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
      /[\r\n]/.test(name+(organisation||'')) || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email) ||
      typeof projectType!=='string'||!Object.hasOwn(TYPE_LABELS,projectType)) {
    return res.status(400).json({ ok: false, reason: 'missing-fields' });
  }

  const type = TYPE_LABELS[projectType] || projectType || 'Not stated';
  const lines = [
    `From:         ${name}`,
    `Email:        ${email}`,
    organisation ? `Organisation: ${organisation}` : null,
    `Type:         ${type}`,
    '',
    brief,
  ].filter(Boolean);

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
        from: FROM,
        to: [TO],
        // Replying goes straight back to the person who wrote in, not to the site.
        reply_to: email,
        subject: `deneo.ai enquiry — ${name}${organisation ? ` (${organisation})` : ''}`,
        text: lines.join('\n'),
        html:
          `<div style="font:15px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#111">` +
          `<p style="margin:0 0 4px"><strong>${esc(name)}</strong>` +
          (organisation ? ` &middot; ${esc(organisation)}` : '') +
          `</p>` +
          `<p style="margin:0 0 2px"><a href="mailto:${esc(email)}">${esc(email)}</a></p>` +
          `<p style="margin:0 0 18px;color:#666">${esc(type)}</p>` +
          `<div style="white-space:pre-wrap;border-left:3px solid #14ccff;padding-left:14px">${esc(brief)}</div>` +
          `</div>`,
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
