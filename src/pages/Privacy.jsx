import GlobalLayout from '@/components/layout/GlobalLayout';
import {useSeo} from '@/lib/seo';
import {CONTACT_EMAIL} from '@/lib/contact';
export default function Privacy(){
  useSeo('/privacy');
  return <GlobalLayout><article className="shell study">
    <div className="page-head"><p className="eyebrow">Deneo.AI · 14 December 2026</p>
      <h1>Privacy notice</h1><p className="lede-copy">How I handle website enquiries and project updates.</p></div>
    <section className="story"><h2>Your enquiry</h2><div>
      <p>I use your name, email, optional organisation, brief and any requested call time to respond, arrange a meeting or prepare your quote. I need your email to reply. You can also contact me directly.</p>
      <p>An enquiry does not sign you up for marketing. Leave passwords, financial information, customer records and other sensitive material out of the form.</p></div></section>
    <section className="story"><h2>Where information goes</h2><div>
      <p>Vercel hosts this site. Supabase stores enquiries. Resend delivers notifications to my business inbox, which uses Namecheap Private Email and Gmail. Some providers process data outside Australia.</p>
      <p>The site records page and project views, selected links and contact form activity to help me see what works. These records can include the referring site. Hosting and email providers may also record technical information such as IP addresses.</p>
      <p>I may save enquiry details to a private project workspace. The desk keeps encrypted records on my device and supports encrypted backups. I may also need to retain correspondence and billing records for the project or for legal and accounting obligations.</p></div></section>
    <section className="story"><h2>Client updates</h2><div>
      <p>The project viewer opens a passphrase-protected copy on your device. It does not upload your file or passphrase. Opening shared links or sending an email uses the destination service. Close the update when you finish on a shared device.</p></div></section>
    <section className="story"><h2>Questions or corrections</h2><div>
      <p>To ask about your details, request access, correction or deletion, withdraw marketing permission or raise a privacy concern, email <a className="plain-link" href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a>. I may need to verify your identity first.</p></div></section>
  </article></GlobalLayout>;
}
