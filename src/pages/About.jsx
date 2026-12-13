import Shot from '@/components/ui/Shot';
import { Link } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { Enquire, ProjectCard, usePortfolio } from '@/components/Portfolio';
import { useSeo, personJsonLd } from '@/lib/seo';

export default function About() {
  const projects = usePortfolio('/about');
  useSeo({title: 'About Dene', description: 'Meet the Brisbane developer behind SubSecta, XertOS and canitick.it.', path: '/about', jsonLd: personJsonLd});
  return <GlobalLayout>
    <div className="shell">
      <div className="about-intro"><div className="page-head">
        <p className="eyebrow">About <i/> Brisbane, AU</p>
        <h1>I’m <em>Dene.</em></h1>
        <p className="lede-copy">I design and build software for people who have a business to run. You work directly with me from the first sketch through to launch.</p>
        <Link to="/contact" className="plain-link">Work with me ↗</Link>
      </div>
      <Link className="portrait" to="/systems/aftermath-events" aria-label="Explore Aftermath Raves">
        <Shot name="aftermath-events-stage" alt="Aftermath Raves event page" eager/>
        <Shot name="subsecta-arts-ios-EventStudioCanvas" alt="Event design on iPhone" eager/>
        <span className="eyebrow">Aftermath Raves <i/> Brisbane ↗</span>
      </Link></div>
      <section className="story">
        <h2>From the dance floor<br/>to the <em>front desk</em></h2>
        <div><p>I run <Link to="/systems/aftermath-events">Aftermath Raves</Link> in Brisbane. I know what it’s like to be answering messages, coordinating artists and trying to get everyone through the door on the same night.</p>
        <p>That experience shapes the questions I ask about any project. Who uses this on a busy day? What do they need in front of them? Where are they copying the same information twice?</p>
        <p>For a gym, that might mean turning one class plan into a member booking screen, a coach’s schedule and a workout on the TV. For a production crew, it might mean turning a quote into a list of gear to load.</p></div>
      </section>
      <div className="work-grid">{projects.filter(p => ['aftermath-events','xertos'].includes(p.slug)).map(p => <ProjectCard key={p.slug} project={p} />)}</div>
    </div>
    <Enquire />
  </GlobalLayout>;
}
