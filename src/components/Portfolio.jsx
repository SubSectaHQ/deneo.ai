import { Threads } from './layout/Details';
import { MotionContext } from './layout/Motion';
import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { seedProjects, fetchProjects, trackPageView } from '@/lib/content';
import { heroShot, PROJECT_SHOTS } from '@/lib/projectShots';
import StudioSwitch, { viewOptions } from './case-study/StudioSwitch';
import Shot, { SHOTS } from '@/components/ui/Shot';

export function usePortfolio(page) {
  const [projects, setProjects] = useState(seedProjects);
  useEffect(() => {
    const controller = new AbortController();
    if (page) trackPageView(page);
    fetchProjects({ signal: controller.signal }).then(rows => {
      if (!controller.signal.aborted) setProjects(rows);
    });
    return () => controller.abort();
  }, [page]);
  return projects;
}

export function ProjectCard({ project, eager = false, wide = false }) {
  const { moving } = useContext(MotionContext);
  const tilt = event => {
    if (!moving || event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const u = (event.clientX - rect.left) / rect.width;
    const v = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--rx', (0.5-v)*7 + 'deg');
    card.style.setProperty('--ry', (u-0.5)*9 + 'deg');
    card.style.setProperty('--mx', 100*u + '%');
    card.style.setProperty('--my', 100*v + '%');
  };
  const cover = heroShot(project.slug);
  const app = PROJECT_SHOTS[project.slug]?.find(s => s.kind === 'iPhone');
  return <Link to={'/systems/' + project.slug} className="project-link" data-wide={wide} data-brand={project.slug}>
    <div onPointerMove={tilt} className={'cover cover-' + project.slug}>
      {cover && <span className="cover-haze" aria-hidden="true" style={{backgroundImage:'url('+SHOTS[cover.name].lqip+')'}}/>}
      {cover && <Shot name={cover.name} alt={cover.caption} eager={eager} className="site-shot" />}
      {app && <Shot name={app.name} alt={app.caption} eager={eager} className="phone-shot" />}
    </div>
    <div className="project-meta"><span>{project.category}</span>{app && <span>Web + iOS</span>}</div>
    <h3>{project.title}<ArrowUpRight aria-hidden="true" /></h3>
    <p>{project.shortDesc}</p>
  </Link>;
}

function StudioFeature({ project, views }) {
  const [active, setActive] = useState('Web');
  const studio = active !== 'Web';
  const studioShot = views.find(view => view.kind === (studio ? active : views[1].kind));
  const label = active === 'Web' ? 'Explore the website' : active === 'iPhone' ? 'See the iPhone app' : 'Explore the ' + active;
  const website = heroShot(project.slug);
  const selected = studio ? studioShot : website;
  const link = '/systems/' + project.slug + (studio ? '?screen=' + selected.name : '');
  return <article className="studio-feature" data-project={project.slug} data-studio={studio} data-view={active}>
    <div className="studio-copy">
      <div className="eyebrow">{project.category}</div>
      <h3><Link to={link}>{project.title}</Link></h3>
      <p>{project.shortDesc}</p>
      <StudioSwitch views={views} active={active} onSelect={setActive}/>
      <Link className="plain-link" to={link} aria-live="polite">
        {label} <ArrowRight size={18} aria-hidden="true"/>
      </Link>
    </div>
    <Link className="studio-pair project-link" to={link} aria-label={project.title + ' — ' + selected.caption}>
      <Shot name={website.name} className="pair-web" alt="" />
      <Shot key={studioShot.name} name={studioShot.name} className="pair-studio" alt="" />
    </Link>
  </article>;
}

export function WorkGrid({ projects }) {
  const options = projects.map(p => viewOptions(PROJECT_SHOTS[p.slug] ?? []));
  let paired = false;
  return <div className="work-grid">
    {projects.map((p, i) => {
      const views = options[i];
      const wide = !paired && (i === projects.length-1 || options[i+1].length > 0);
      paired = !views.length && !paired && !wide;
      return views.length
        ? <StudioFeature key={p.slug} project={p} views={views} />
        : <ProjectCard key={p.slug} project={p} eager={i < 2} wide={wide} />;
    })}
  </div>;
}

export function Enquire() {
  return <section className="shell invite">
    <Threads/>
    <h2>What do you want<br/> to <em>build?</em></h2>
    <Link className="cta" to="/contact">Start a project <ArrowRight aria-hidden="true" /></Link>
  </section>;
}
