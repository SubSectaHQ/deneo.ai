import PhoneShowcase from '@/components/PhoneShowcase';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, ArrowRight } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { Enquire, WorkGrid, usePortfolio } from '@/components/Portfolio';
import { useSeo, personJsonLd } from '@/lib/seo';
import Sculpture from '@/components/hero/Sculpture';

export default function Home() {
  const projects = usePortfolio('/');
  useSeo({
    title: 'Websites, apps and business software in Brisbane',
    description: 'Independent Brisbane developer building websites, mobile apps and business systems for event organisers, gyms, studios and creative communities.',
    path: '/', jsonLd: personJsonLd,
  });
  return <GlobalLayout>
    <section className="hero-section">
      <div className="shell hero-inner">
        <div className="intro">
          <p className="eyebrow">Independent developer <i/> Brisbane, AU</p>
          <h1><span className="line">Websites, apps</span>{' '}<span className="line">&amp; the systems</span>{' '}<span className="line">behind them<span>.</span></span></h1>
          <p className="lede-copy">I’m Dene. I build the parts your customers see and the tools your team uses to run the business.</p>
          <div className="actions">
            <a className="cta" href="#work" onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              const active = event.currentTarget.closest('[data-motion]')?.getAttribute('data-motion') === 'on';
              const target = document.getElementById('work');
              target.focus({ preventScroll: true });
              target.scrollIntoView({ behavior: active ? 'smooth' : 'auto' });
            }}>Explore work <ArrowDown aria-hidden="true"/></a>
            <Link to="/about" className="plain-link">About me <ArrowUpRight aria-hidden="true"/></Link>
          </div>
        </div>
        <Sculpture />
      </div>
    </section>
    <section id="work" tabIndex={-1} className="shell work outline-none">
      <div className="section-top">
        <h2>Selected work</h2>
        <Link className="plain-link" to="/systems">All projects ({projects.length}) <ArrowRight aria-hidden="true" /></Link>
      </div>
      <WorkGrid projects={projects.slice(0, 9)} />
      <Link className="outline-link" to="/systems">View all {projects.length} projects <ArrowRight aria-hidden="true"/></Link>
    </section>
    <PhoneShowcase projects={projects} />
    <Enquire />
  </GlobalLayout>;
}
