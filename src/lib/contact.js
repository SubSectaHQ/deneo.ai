/**
 * Where enquiries go.
 *
 * This was previously typed into four separate files — the contact form, the CTA
 * block, the footer and the command menu — so changing it meant finding all four
 * and missing one. It is one constant now, and every surface reads it.
 */
export const CONTACT_EMAIL = 'deneop24@gmail.com';

/** `mailto:` with the subject and body pre-filled, so a fallback costs no retyping. */
export function mailtoHref({ subject = undefined, body = undefined } = {}) {
  const parts = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  // mailto URLs are length-limited in several mail clients, and a truncated draft
  // is recoverable in a way a dropped one is not.
  if (body) parts.push(`body=${encodeURIComponent(String(body).slice(0, 1500))}`);
  return `mailto:${CONTACT_EMAIL}${parts.length ? `?${parts.join('&')}` : ''}`;
}
