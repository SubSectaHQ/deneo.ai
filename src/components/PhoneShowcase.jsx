import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_SHOTS } from '@/lib/projectShots';
import { MotionContext, pulse } from './layout/Motion';
import Shot from './ui/Shot';
import { cardPose, settle, snapTarget, wrap } from './phoneMotion';

const route = item => '/systems/' + item.project.slug + '?screen=' + item.screen.name;

export default function PhoneShowcase({ projects }) {
  const apps = projects.flatMap(project => {
    const screen = PROJECT_SHOTS[project.slug]?.find(s => s.kind === 'iPhone');
    return screen ? [{project, screen}] : [];
  });
  return apps.length < 2 ? null : <Deck apps={apps} key={apps.map(a => a.project.slug).join(',')}/>;
}

function Deck({ apps }) {
  const count = apps.length;
  const [current, setCurrent] = useState(0);
  const {moving, tactile} = useContext(MotionContext);
  const deck = useRef(null);
  const position = useRef(0);
  const goal = useRef(0);
  const frame = useRef(0);
  const drag = useRef(null);
  const blockTap = useRef(false);
  const compact = useRef(false);
  const {project, screen} = apps[current];

  // The same six links stay mounted, including the one behind the fan.
  // Only composited properties change as the finger moves.
  function paint(value) {
    position.current = value;
    const cards = deck.current.children;
    for (let i=0; i<count; i++) {
      const pose = cardPose(i, value, count, compact.current);
      const card = cards[i];
      card.style.transform = pose.transform;
      card.style.opacity = String(pose.opacity);
      card.style.zIndex = String(pose.layer);
      card.style.pointerEvents = pose.opacity < .25 ? 'none' : 'auto';
      card.lastElementChild.style.opacity = String(pose.shade);
    }
  }

  useLayoutEffect(() => {
    const mq = window.matchMedia('(max-width:767px)');
    function layout() {
      compact.current = mq.matches;
      paint(position.current);
    }
    layout();
    mq.addEventListener('change', layout);
    if (!moving && !drag.current) paint(goal.current);
    return () => {
      mq.removeEventListener('change', layout);
      cancelAnimationFrame(frame.current);
    };
  }, [moving, count]);

  function go(next, speed=0) {
    cancelAnimationFrame(frame.current);
    goal.current = next;
    setCurrent(wrap(next, count));
    if (!moving || Math.abs(next - position.current) < .001) {
      paint(next);
      return;
    }
    let last = performance.now();
    let velocity = Math.max(-5, Math.min(5, speed));
    const step = now => {
      const dt = Math.max(0, Math.min(.05, (now - last) / 1000));
      last = now;
      const sample = settle(position.current, velocity, next, dt);
      velocity = sample.speed;
      if (Math.abs(next - sample.position) < .001 && Math.abs(velocity) < .02) {
        paint(next);
        return;
      }
      paint(sample.position);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function select(i) {
    const distance = wrap(i - goal.current + Math.floor(count/2), count) - Math.floor(count/2);
    go(goal.current + distance);
  }

  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    blockTap.current = false;
    drag.current = {id:e.pointerId, x:e.clientX, y:e.clientY, lastX:e.clientX, time:e.timeStamp,
      speed:0, origin:position.current, locked:false, width:deck.current.firstElementChild.offsetWidth};
  }

  function track(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !d.width) return;
    const dx = d.x - e.clientX;
    const dy = d.y - e.clientY;
    if (!d.locked) {
      if (Math.max(Math.abs(dx),Math.abs(dy)) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { drag.current = null; return; }
      d.locked = true;
      blockTap.current = true;
      cancelAnimationFrame(frame.current);
      d.origin = position.current;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = 'true';
    }
    const elapsed = e.timeStamp - d.time;
    if (elapsed > 0) {
      const v = (d.lastX - e.clientX) * 1000 / (d.width * Math.max(8,elapsed));
      d.speed += (v - d.speed) * (1 - Math.exp(-elapsed/35));
    }
    d.lastX = e.clientX;
    d.time = e.timeStamp;
    const offset = dx / d.width;
    const distance = Math.abs(offset);
    const eased = distance <= 1 ? distance : 1 + .09 * Math.tanh((distance - 1) * 6);
    paint(d.origin + Math.sign(offset)*eased);
  }

  function finish(e, cancelled=false) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.locked) return;
    delete e.currentTarget.dataset.dragging;
    const velocity = e.timeStamp - d.time > 80 ? 0 : d.speed;
    const next = cancelled ? goal.current : snapTarget(position.current, d.origin, velocity, d.x - e.clientX);
    if (tactile && next !== goal.current) pulse();
    go(next, cancelled ? 0 : velocity);
  }

  return <section aria-label="Native app showcase" aria-roledescription="carousel" className="phone-show" data-brand={project.slug}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        go(goal.current + (e.key === 'ArrowLeft' ? -1 : 1));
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
          <button aria-label="Previous app" onClick={() => go(goal.current-1)}><ArrowLeft /></button>
          <button aria-label="Next app" onClick={() => go(goal.current+1)}><ArrowRight /></button>
          <Link className="plain-link" to={route(apps[current])}>View project <ArrowUpRight/></Link>
        </div>
        <div className="phone-tabs" role="group" aria-label="Select app">
          {apps.map((item,i) => <button key={item.project.slug} aria-label={'Select '+item.project.title}
            aria-pressed={current===i} onClick={() => select(i)}/>)}
        </div>
      </div>
      <div ref={deck} className="phone-deck" onPointerDown={start} onPointerMove={track}
        onPointerUp={e => finish(e)} onPointerCancel={e => finish(e,true)}
        onLostPointerCapture={e => { if (e.target===e.currentTarget) finish(e,true); }}
        onDragStart={e => e.preventDefault()}
        onClickCapture={e => {
          if (blockTap.current && e.detail) { e.preventDefault(); e.stopPropagation(); }
          blockTap.current = false;
        }}>
        {apps.map((item,i) => <div key={item.project.slug} className="show-phone" data-front={i===current}>
          <Link to={route(item)} draggable={false} tabIndex={i===current ? 0 : -1}
            aria-label={i===current ? 'View '+item.project.title : 'Show '+item.project.title}
            onClick={e => {
              if (current !== i && !e.metaKey && !e.ctrlKey) { e.preventDefault(); select(i); }
            }}>
            <Shot name={item.screen.name} alt={item.project.title + ' — ' + item.screen.caption}/>
          </Link>
          <span aria-hidden="true"/>
        </div>)}
      </div>
    </div>
  </section>;
}
