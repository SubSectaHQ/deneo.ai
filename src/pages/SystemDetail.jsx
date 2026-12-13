import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import GlobalLayout from '@/components/layout/GlobalLayout';
import Shot from '@/components/ui/Shot';
import ProjectGallery from '@/components/case-study/ProjectGallery';
import { seedProjects, fetchProjects, trackProjectView, trackCtaClick } from '@/lib/content';
import { useSeo } from '@/lib/seo';
import { ServiceLinks } from './Service';
import { heroShot } from '@/lib/projectShots';
import { Enquire } from '@/components/Portfolio';

export default function SystemDetail() {
  const { slug } = useParams();
  const [projects, setProjects] = useState(seedProjects);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetchProjects({ signal: controller.signal }).then(rows => {
      if (!controller.signal.aborted) { setProjects(rows); setReady(true); }
    });
    return () => controller.abort();
  }, []);
  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];
  const next = projects[(index+1) % projects.length];
  useSeo('/systems/' + slug, project);
  const found = index >= 0;
  useEffect(() => { if (found) trackProjectView(slug); }, [found, slug]);
  if (!project) return <GlobalLayout><div className="shell page-head">
    <h1>{ready ? 'Project not found' : 'Loading project…'}</h1><Link to="/systems">Browse all projects</Link>
  </div></GlobalLayout>;

  return <GlobalLayout>
    <article className="shell study" data-brand={slug} key={slug}>
      <div className="study-path"><Link className="plain-link" to="/systems"><ArrowLeft/> All projects</Link>
        <span className="eyebrow">{String(index+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span></div>
      <div className="study-lead">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="lede-copy">{project.shortDesc}</p>
          {project.url && /^https:\/\//i.test(project.url) &&
            <a className="cta" href={project.url} target="_blank" rel="noopener noreferrer"
              onClick={() => trackCtaClick('/systems/' + slug, project.url)}>
              {slug === 'aftermath-events' ? 'View event' : 'Visit website'} <ArrowUpRight/>
            </a>}
          {slug === 'subsecta-arts' && <p><a className="plain-link" href="https://apps.microsoft.com/detail/9N0ML9R7K795" target="_blank" rel="noopener noreferrer" onClick={() => trackCtaClick('/systems/' + slug, 'https://apps.microsoft.com/detail/9N0ML9R7K795')}>SubSecta on Microsoft Store <ArrowUpRight aria-hidden="true"/></a></p>}
        </div>
        <ProjectGallery key={slug} project={project}/>
      </div>
      <section className="story"><h2>The <em>brief</em></h2><div><p>{project.problem}</p><p>{project.solution}</p></div></section>
      <section className="feature-list">{project.features.map((f,i) =>
        <div key={f.title}><span className="eyebrow">{String(i+1).padStart(2,'0')}</span><h3>{f.title}</h3><p>{f.desc}</p></div>)}</section>
      <section className="story"><h2>Behind the <em>scenes</em></h2><div><p>{project.architecture}</p>
        <ul className="tech">{project.techStack.map(t => <li key={t}>{t}</li>)}</ul></div>
      </section>
      {next && next !== project && <Link className="next-case" to={'/systems/'+next.slug}>
        <div><span className="eyebrow">Next project</span><strong>{next.title} <ArrowRight/></strong></div>
        {heroShot(next.slug) && <Shot name={heroShot(next.slug).name} alt=""/>}
      </Link>}
    </article>
    <ServiceLinks project={slug}/>
    <Enquire/>
  </GlobalLayout>;
}
