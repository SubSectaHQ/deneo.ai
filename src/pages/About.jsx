import { ServiceLinks } from './Service';
import { Link } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { Enquire, ProjectCard, usePortfolio } from '@/components/Portfolio';
import { useSeo } from '@/lib/seo';

export default function About() {
  const projects = usePortfolio('/about');
  useSeo('/about');
  return <GlobalLayout>
    <div className="shell">
      <div className="about-intro"><div className="page-head">
        <p className="eyebrow">About <i/> Brisbane, AU</p>
        <h1>I’m <em>Dene.</em></h1>
        <p className="lede-copy">I design and build software for people who have a business to run. You work directly with me from the first sketch through to launch.</p>
        <Link to="/contact" className="plain-link">Work with me ↗</Link>
      </div>
      <figure className="portrait founder-portrait">
        <img src="/deneo-founder.webp" alt="Dene Palmer, founder of Deneo.AI" width="845" height="838" fetchPriority="high" decoding="async" />
        <figcaption className="founder-caption"><span><strong>Dene Palmer</strong><small>Founder &amp; developer</small></span><span className="founder-location">Brisbane, Australia</span></figcaption>
      </figure></div>
      <section className="story">
        <h2>From the dance floor<br/>to the <em>front desk</em></h2>
        <div><p>I created and own <Link to="/systems/subsecta-arts">SubSecta</Link>, a music and arts community platform where artists and creatives can share their work, connect, collaborate and take part in events.</p>
        <p>I also founded <Link to="/systems/aftermath-events">Aftermath Raves</Link> in Brisbane. I know what it’s like to be answering messages, coordinating artists and trying to get everyone through the door on the same night. I created and own <Link to="/systems/ticketing-os">canitick.it</Link> to complement the events brand, bringing ticket sales and door operations together for event organisers.</p>
        <p>I build connected websites, apps and the systems behind them, bringing more of a business’s operations together. That can reduce reliance on disconnected services while keeping useful integrations where they make sense.</p>
        <p>That experience shapes the questions I ask about any project. Who uses this on a busy day? What do they need in front of them? Where are they copying the same information twice?</p>
        <p>For a gym, that might mean turning one class plan into a member booking screen, a coach’s schedule and a workout on the TV. For a production crew, it might mean turning a quote into a list of gear to load.</p></div>
      </section>
      <div className="work-grid">{['subsecta-arts', 'aftermath-events', 'xertos'].map(slug => projects.find(p => p.slug === slug)).filter(Boolean).map(project => <ProjectCard key={project.slug} project={project} />)}</div>
    </div>
    <ServiceLinks/>
    <Enquire />
  </GlobalLayout>;
}
