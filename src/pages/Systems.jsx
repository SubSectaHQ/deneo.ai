import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import { Enquire, WorkGrid, usePortfolio } from '@/components/Portfolio';
import { heroShot } from '@/lib/projectShots';
import { useSeo } from '@/lib/seo';
import Shot from '@/components/ui/Shot';

const options = ['All', 'Websites', 'Mobile apps', 'Business software', 'Events'];

function ProjectIndex({ projects }) {
  const [focus, setFocus] = useState('');
  const featured = projects.find(p => p.slug===focus) ?? projects[0];
  const shot = heroShot(featured?.slug);
  return <div className="work-index">
    <div>
      {projects.map((project,i) => {
        const cover = heroShot(project.slug);
        return <Link className="index-row" key={project.slug} to={'/systems/'+project.slug}
          onPointerEnter={() => setFocus(project.slug)} onFocus={() => setFocus(project.slug)}
          data-lit={featured === project}>
          <span className="eyebrow">{String(i+1).padStart(2,'0')}</span>
          {cover && <Shot name={cover.name} alt=""/>}
          <div><h2>{project.title}</h2><p>{project.category}</p></div>
          <ArrowUpRight/>
        </Link>;
      })}
    </div>
    {featured && <Link className="index-art" to={'/systems/'+featured.slug} data-brand={featured.slug}>
      <div className="cover">{shot && <Shot key={shot.name} className="site-shot" name={shot.name} alt={featured.title} eager/>}</div>
      <p>{featured.shortDesc}</p>
    </Link>}
  </div>;
}

export default function Systems() {
  const projects = usePortfolio('/systems');
  const [params, setParams] = useSearchParams();
  const active = options.find(t => t === params.get('type')) || 'All';
  const list = params.get('view') === 'list';
  const filtered = projects.filter(p => active === 'All' || p.tags?.includes(active));
  function update(type, asList) {
    const next = new URLSearchParams();
    if (type !== 'All') next.set('type', type);
    if (asList) next.set('view','list');
    setParams(next, {replace:true,preventScrollReset:true});
  }
  useSeo({ title: 'Projects', path: '/systems', description: 'Explore websites, mobile apps, software for businesses and live event technology built by Dene in Brisbane.' });
  return <GlobalLayout>
    <section className="shell work catalogue">
      <div className="page-head">
        <div><p className="eyebrow">Portfolio</p><h1>All <em>projects.</em></h1></div>
        <div className="view-mode" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => update(active,false)}><LayoutGrid size={19}/></button>
          <button aria-label="List view" aria-pressed={list} onClick={() => update(active,true)}><List size={21}/></button>
        </div>
      </div>
      <div className="filters">
        {options.map(type => <button key={type} aria-pressed={active === type}
          onClick={() => update(type,list)}>{type}</button>)}
        <span aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</span>
      </div>
      {list ? <ProjectIndex projects={filtered}/> : <WorkGrid projects={filtered} />}
    </section>
    <Enquire />
  </GlobalLayout>;
}
