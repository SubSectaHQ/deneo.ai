import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { ProjectCard, usePortfolio } from '@/components/Portfolio';
import { services } from '@/lib/services';
import { useSeo } from '@/lib/seo';
import './services.css';

export function ServiceLinks({ except = '', project = '' }) {
  const choices = services.filter(s => s.path !== except && (!project || s.projects.includes(project)));
  if (!choices.length) return null;
  return <section className="shell services">
    <h2>{project || except ? 'Related services' : 'What I build'}</h2>
    <div>{choices.map(s => <Link key={s.path} to={s.path}>
      <strong>{s.name} <ArrowUpRight aria-hidden="true"/></strong>
      <span>{s.pitch}</span>
    </Link>)}
      {(!project||project==='boblet')&&<Link to="/av-hire-software"><strong>AV hire software <ArrowUpRight aria-hidden="true"/></strong><span>Try a late order change and see how it affects packing.</span></Link>}
      {(!project||project==='xertos')&&<Link to="/gym-management-software"><strong>Gym management software <ArrowUpRight aria-hidden="true"/></strong><span>Follow a cancellation from the front desk to the next member.</span></Link>}
    </div>
  </section>;
}

export default function Service({ service: s }) {
  const projects = usePortfolio(s.path);
  const examples = s.projects.map(slug => projects.find(p => p.slug === slug)).filter(Boolean);
  useSeo(s.path);
  return <GlobalLayout>
    <article className="shell service">
      <div className="service-lead">
        <div className="page-head">
          <p className="eyebrow">Services <i/> Brisbane, Australia</p>
          <h1>{s.name} <em>in Brisbane</em></h1>
          <p className="lede-copy">{s.intro}</p>
          <Link to="/contact" className="cta">Request a quote <ArrowUpRight/></Link>
        </div>
        <ProjectCard project={examples[0]} eager/>
      </div>
      <section className="story"><h2>{s.example}</h2><div><p>{s.detail}</p>
        <Link className="plain-link" to={'/systems/'+examples[0].slug}>Explore {examples[0].title} <ArrowRight/></Link>
      </div></section>
      <section className="story"><h2>{s.question}</h2><div><p>{s.answer}</p></div></section>
      <section className="service-work">
        <h2>More examples</h2>
        {examples.slice(1).map(p => <Link key={p.slug} to={'/systems/'+p.slug}>
          <strong>{p.title}</strong><span>{p.shortDesc}</span><ArrowUpRight aria-hidden="true"/>
        </Link>)}
      </section>
      <section className="story"><h2>Where to start</h2><div><p>{s.brief}</p>
        <Link to="/contact" className="plain-link">Tell me about your project <ArrowRight/></Link>
      </div></section>
    </article>
    <ServiceLinks except={s.path}/>
  </GlobalLayout>;
}
