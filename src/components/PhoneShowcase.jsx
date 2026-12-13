import { useContext, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_SHOTS } from '@/lib/projectShots';
import { MotionContext, pulse } from './layout/Motion';
import Shot from './ui/Shot';

export default function PhoneShowcase({ projects }) {
  const apps = projects.flatMap(project => {
    const screen = PROJECT_SHOTS[project.slug]?.find(s => s.kind === 'iPhone');
    return screen ? [{project, screen}] : [];
  });
  const [active, setActive] = useState(0);
  const { tactile } = useContext(MotionContext);
  const touch = useRef(null);
  const count = apps.length;
  if (count < 2) return null;
  const current = active % count;
  const {project, screen} = apps[current];
  const move = step => setActive(i => (i + step + count) % count);
  const route = item => '/systems/' + item.project.slug + '?screen=' + item.screen.name;
  const swipe = event => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = start.clientX - event.changedTouches[0].clientX;
    const dy = start.clientY - event.changedTouches[0].clientY;
    if (Math.abs(dx) <= Math.max(40, Math.abs(dy) * 1.5)) return;
    move(Math.sign(dx));
    if (tactile) pulse();
  };
  return <section aria-label="Native app showcase" aria-roledescription="carousel" className="phone-show" data-brand={project.slug}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        move(e.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className="shell showcase-inner">
      <div className="showcase-copy">
        <p className="eyebrow">Native iOS <i/> {current+1} of {count}</p>
        <div aria-live="polite" aria-atomic="true">
          <div className="showcase-caption" key={project.slug}>
            <h2>{project.title}</h2>
            <p>{screen.caption}</p>
          </div>
        </div>
        <div className="arrows">
          <button aria-label="Previous app" onClick={() => move(-1)}><ArrowLeft /></button>
          <button aria-label="Next app" onClick={() => move(1)}><ArrowRight /></button>
          <Link className="plain-link" to={route(apps[current])}>View project <ArrowUpRight/></Link>
        </div>
        <div className="phone-tabs" role="group" aria-label="Select app">
          {apps.map((item,i) => <button key={item.project.slug} aria-label={'Select '+item.project.title}
            aria-pressed={current===i} onClick={() => setActive(i)}/>)}
        </div>
      </div>
      <div className="phone-deck"
        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}>
        {apps.map((item, i) => {
          const distance = (i - current + count + Math.floor(count / 2)) % count - Math.floor(count / 2);
          const step = Math.abs(distance);
          const style = {
            '--shift': distance, '--step': step, zIndex: count - step,
          };
          const image = <Shot name={item.screen.name} alt={item.project.title + ' — ' + item.screen.caption} />;
          return <div key={item.project.slug} className="show-phone" style={style} aria-hidden={step > 2}>
            {distance === 0
              ? <Link to={route(item)}>{image}</Link>
              : <button tabIndex={-1} aria-label={'Show ' + item.project.title} onClick={() => setActive(i)}>{image}</button>}
          </div>;
        })}
      </div>
    </div>
  </section>;
}
