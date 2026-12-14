import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import Shot from '@/components/ui/Shot';
import { trackCtaClick, trackPageView } from '@/lib/content';
import { PROJECT_SHOTS } from '@/lib/projectShots';
import { useSeo } from '@/lib/seo';
import './industry.css';

const industries = {
  hire: {
    path: '/av-hire-software',
    label: 'AV hire software',
    headline: ['A late change.', 'One pick list.'],
    intro: 'I build software that connects hire quotes, stock and warehouse scans. When the order changes, the crew can see exactly what to load.',
    sample: 'Wireless mics',
    stages: [
      {
        title: '2 packed, 2 spare',
        text: 'The crew has packed the two mics on the quote. Now the client wants six for a panel discussion.',
        button: 'Change the order to 6',
      },
      {
        title: '2 short. Packing paused.',
        text: 'The old list is withdrawn. Only four mics are available. The client agrees to share them between speakers.',
        button: 'Approve the revised 4',
      },
      {
        title: '4 on the new list',
        text: 'The revised quote replaces the original. The crew checks all four mics against the new list before dispatch.',
        button: 'Reset the job',
      },
    ],
    slug: 'boblet',
    project: 'Boblet Entertainment',
    desktop: 'boblet-hire',
    phone: 'boblet-bob-iphone',
    story: 'The hire team works from a production brief. The warehouse crew needs to know which items belong on which truck. For Boblet, I connected the online hire catalogue, staff portal and iPhone scanner.',
    outcome: 'Staff can see the venue, crew call and quote status together. When a truck carries several jobs, the crew can open the right equipment list, scan gear out and check it back in.',
    links: [['Job planner', 'boblet-bob-planner'], ['iPhone scanner', 'boblet-bob-iphone']],
    review: 'Walk me through the last order that changed after packing started. We’ll trace who had to update what, and whether your existing software can already handle it.',
  },
  gym: {
    path: '/gym-management-software',
    label: 'Gym management software',
    headline: ['A spot opens.', 'Who’s next?'],
    intro: 'I build gym software that connects the front desk, member app and training floor. Your coaches and members can work from the same class schedule.',
    sample: 'Strength class',
    stages: [
      {
        title: '8 booked, 1 waiting',
        text: 'The evening class is full. A member calls the front desk to give up their spot just before the session.',
        button: 'Cancel one booking',
      },
      {
        title: '7 booked, 1 held',
        text: 'The first person on the waitlist gets an offer. The spot stays reserved while they decide.',
        button: 'Accept as the next member',
      },
      {
        title: '8 booked, waitlist clear',
        text: 'The new booking appears in the member’s app and on the coach’s roll. The class is full again.',
        button: 'Reset the class',
      },
    ],
    slug: 'xertos',
    project: 'XertOS',
    desktop: 'xertos-console-schedule',
    phone: 'xertos-ios-mine',
    story: 'A timetable needs to work for three people at once. A member wants to book, the front desk needs to check them in and a coach needs the session plan on the gym floor.',
    outcome: 'I built XertOS around one shared schedule. Staff plan the week in the console, members manage bookings and passes on their phones, and Apple TV and Android TV apps display the timetable or workout.',
    links: [['Member bookings', 'xertos-ios-mine'], ['Gym display', 'xertos-tv']],
    review: 'Tell me what happens when a full class changes at short notice. We’ll follow it from the front desk to the member’s phone and look for steps your staff could skip.',
  },
};

// The sample has no connection to a live inventory, timetable or customer record.
function Illustration({ kind, step }) {
  const hire = kind === 'hire';
  const count = hire ? 6 : 8;
  function status(i) {
    if (!hire) return i !== 7 ? 'active' : ['active', 'held', 'new'][step];
    if (i >= 4) return step === 1 ? 'missing' : 'empty';
    return i < 2 || step > 0 ? 'active' : 'spare';
  }
  return <div className="ind-diagram" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => <div key={i} data-state={status(i)}>
      {hire ? <svg viewBox="0 0 32 84" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity=".14"/>
        <path d="M4 16h24M9 26l2.8 50h8.4L23 26M10 34h12M12 72h8"/>
        <rect x="14" y="41" width="4" height="8" rx="2" fill="currentColor"/>
        {i >= 4 && step === 1 && <path d="M2 58l28-27" strokeWidth="3"/>}
      </svg> : <svg viewBox="0 0 60 32" stroke="currentColor" strokeWidth="2" fill="none">
        <rect x="12" y="3" width="36" height="26" rx="3" fill="currentColor" fillOpacity=".1"/>
        <path d="M6 10v12m4-16v20m44-16v12M50 6v20M2 16h56"/>
      </svg>}
      <span>{String(i + 1).padStart(2, '0')}</span>
    </div>)}
  </div>;
}

function Walkthrough({ kind, industry }) {
  const [step, setStep] = useState(0);
  const current = industry.stages[step];
  const done = step === industry.stages.length - 1;
  return <section className="ind-demo" aria-label={'Interactive example — ' + industry.sample}>
    <div className="ind-strip"><span>Demo · {industry.sample}</span><span>0{step + 1} / 03</span></div>
    <Illustration kind={kind} step={step}/>
    <div className="ind-change" aria-live="polite" aria-atomic="true">
      <h2>{current.title}</h2><p>{current.text}</p>
    </div>
    <button type="button" onClick={() => setStep(done ? 0 : step + 1)}>
      {current.button}{done ? <RotateCcw size={17} aria-hidden="true"/> : <ArrowRight size={18} aria-hidden="true"/>}
    </button>
  </section>;
}

function WorkExample({ industry }) {
  const { slug, project, desktop, phone, story, outcome, links } = industry;
  const shots = PROJECT_SHOTS[slug];
  const gallery = '/systems/' + slug;
  return <section className="ind-case">
    <div className="ind-copy">
      <p className="eyebrow">Case study</p>
      <h2>{project}</h2>
      <p>{story}</p><p>{outcome}</p>
      <Link className="plain-link" to={gallery}>Explore the project <ArrowRight aria-hidden="true"/></Link>
    </div>
    <div>
      <div className="ind-shots">
        {[desktop, phone].map(name => <Link key={name} to={gallery + '?screen=' + name}>
          <Shot name={name} alt={shots.find(shot => shot.name === name)?.caption ?? project}/>
        </Link>)}
      </div>
      <div className="ind-screens">
        {links.map(([label, name]) => <Link key={name} to={gallery + '?screen=' + name}>
          {label}<ArrowUpRight size={16} aria-hidden="true"/>
        </Link>)}
      </div>
    </div>
  </section>;
}

export default function Industry({ kind }) {
  const industry = industries[kind];
  const { path, label, headline, intro, review } = industry;
  const destination = '/contact?review=' + kind;
  useSeo(path);
  useEffect(() => { trackPageView(path); }, [path]);

  return <GlobalLayout>
    <article className="shell industry" data-industry={kind}>
      <div className="ind-lead">
        <div>
          <p className="eyebrow">{label}</p>
          <h1>{headline[0]}<br/> {headline[1]}</h1>
          <p className="lede-copy">{intro}</p>
          <Link className="cta" to={destination} onClick={() => trackCtaClick(path, destination)}>
            Get a free 15-minute review <ArrowUpRight aria-hidden="true"/>
          </Link>
        </div>
        <Walkthrough key={kind} kind={kind} industry={industry}/>
      </div>
      <WorkExample industry={industry}/>
      <section className="ind-review">
        <div><p className="eyebrow">Online <i/> Australia-wide</p><h2>Bring one example.</h2></div>
        <div className="ind-copy">
          <p>{review}</p>
          <p>The 15-minute review is free. Leave out names and private records. If you’d like a quote, I’ll scope the work with you and list any ongoing costs separately.</p>
          <Link className="cta" to={destination} onClick={() => trackCtaClick(path, destination)}>
            Request a time <ArrowUpRight aria-hidden="true"/>
          </Link>
        </div>
      </section>
    </article>
  </GlobalLayout>;
}
