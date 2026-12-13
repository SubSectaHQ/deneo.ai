import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { seedProjects, fetchProjects, trackPageView } from '@/lib/content';
import { heroShot, PROJECT_SHOTS } from '@/lib/projectShots';
import Shot from '@/components/ui/Shot';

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

export function ProjectCard({ project, eager = false }) {
  const cover = heroShot(project.slug);
  const app = PROJECT_SHOTS[project.slug]?.find(s => s.kind === 'iPhone');
  return <Link to={'/systems/' + project.slug} className="project-link">
    <div className={'cover cover-' + project.slug}>
      {cover && <Shot name={cover.name} alt={cover.caption} eager={eager} className="site-shot" />}
      {app && <Shot name={app.name} alt={app.caption} eager={eager} className="phone-shot" />}
    </div>
    <div className="project-meta"><span>{project.category}</span>{app && <span>Web + iOS</span>}</div>
    <h3>{project.title}<ArrowUpRight aria-hidden="true" /></h3>
    <p>{project.shortDesc}</p>
  </Link>;
}

export function WorkGrid({ projects }) {
  return <div className="work-grid">
    {projects.map((p, i) => <ProjectCard key={p.slug} project={p} eager={i < 2} />)}
  </div>;
}

export function Enquire() {
  return <section className="shell invite">
    <h2>What do you want to build<span>?</span></h2>
    <Link className="cta" to="/contact">Start a project <ArrowRight aria-hidden="true" /></Link>
  </section>;
}
