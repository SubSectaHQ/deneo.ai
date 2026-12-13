/**
 * Email a new enquiry to the owner.
 *
 * The form's record of truth is the row in Supabase — that write happens first and
 * is what the UI reports success on. This endpoint is the notification on top, so
 * an enquiry does not sit unread in a table nobody opens.
 *
 * Deliberately fail-soft: if the mail provider is not configured, or the send
 * fails, this returns a non-error status and the enquiry is still safely stored.
 * A visitor must never be told their brief failed because a notification did.
 *
 * To turn delivery on, set RESEND_API_KEY in the Vercel project. Optionally set
 * CONTACT_FROM to a verified sender on your own domain; without it Resend's shared
 * onboarding sender is used, which works immediately but is more likely to be
 * filtered by the receiving inbox.
 */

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

  if (!process.env.RESEND_API_KEY) {
    // Not an error: the enquiry is already stored. Say so plainly so the cause is
    // obvious in the logs rather than looking like a silent failure.
    return res.status(200).json({ ok: false, reason: 'no-mail-provider-configured' });
  }

  const { name, email, organisation, projectType, brief } = req.body ?? {};
  if (!name || !email || !brief) {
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
      headers: {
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
      const detail = await r.text();
      console.error('resend send failed', r.status, detail.slice(0, 300));
      // The provider's own message is returned so a misconfiguration is
      // diagnosable from the response instead of only from the function logs. It
      // is an error string, never the key — Resend reports things like an
      // unverified sending domain or a restricted recipient here, and those two
      // need completely different fixes.
      let message;
      try { message = JSON.parse(detail)?.message; } catch { message = detail.slice(0, 200); }
      return res.status(200).json({ ok: false, reason: 'send-failed', status: r.status, message });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('resend request threw', err);
    return res.status(200).json({ ok: false, reason: 'send-threw' });
  }
}
