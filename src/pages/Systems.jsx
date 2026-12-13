import { useSearchParams } from 'react-router-dom';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { Enquire, WorkGrid, usePortfolio } from '@/components/Portfolio';
import { useSeo } from '@/lib/seo';

export default function Systems() {
  const projects = usePortfolio('/systems');
  const [params, setParams] = useSearchParams();
  const options = ['All', 'Websites', 'Mobile apps', 'Business software', 'Events'];
  const active = options.find(t => t === params.get('type')) || 'All';
  const filtered = projects.filter(p => active === 'All' || p.tags?.includes(active));
  useSeo({ title: 'Projects', path: '/systems', description: 'Explore websites, mobile apps, software for businesses and live event technology built by Dene in Brisbane.' });
  return <GlobalLayout>
    <section className="shell work">
      <div className="page-head">
        <p className="eyebrow">Portfolio</p>
        <h1>All projects<span>.</span></h1>
      </div>
      <div className="filters">
        {options.map(type => <button key={type} aria-pressed={active === type}
          onClick={() => setParams(type === 'All' ? {} : { type }, { replace: true })}>{type}</button>)}
        <span aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</span>
      </div>
      <WorkGrid projects={filtered} />
    </section>
    <Enquire />
  </GlobalLayout>;
}
