import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_SHOTS } from '@/lib/projectShots';
import { MotionContext, pulse } from './layout/Motion';
import Shot from './ui/Shot';
import { cardPose, coastPosition, recordPoint, release, releaseSpeed, settle, wrap } from './phoneMotion';

const route = item => '/systems/' + item.project.slug + '?screen=' + item.screen.name;

// These projects also have native Android phone apps. The pictured screens are iPhone captures.
const CROSS_PLATFORM_APPS = new Set(['subsecta-arts', 'xertos', 'ticketing-os', 'caniscan']);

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
  const front = useRef(0);
  const [announced, setAnnounced] = useState(0);
  const {project, screen} = apps[current];

  // The same six links stay mounted, including the one behind the fan.
  // Update the title, links and indicator only when the centre changes.
  function paint(value) {
    position.current = value;
    const index = wrap(Math.round(value), count);
    if (index !== front.current) {
      front.current = index;
      setCurrent(index);
    }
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

  function stop() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }

  function rest(index) {
    stop();
    paint(index);
    goal.current = index;
    setAnnounced(wrap(index, count));
  }

  useLayoutEffect(() => {
    const mq = window.matchMedia('(max-width:767px)');
    function layout() {
      compact.current = mq.matches;
      paint(position.current);
    }
    layout();
    mq.addEventListener('change', layout);
    if (!moving && !drag.current) rest(Math.round(position.current));
    return () => {
      mq.removeEventListener('change', layout);
      stop();
    };
  }, [moving, count]);

  function go(next, duration=0) {
    stop();
    goal.current = next;
    const from = position.current;
    if (!moving || Math.abs(next - from) < .001) {
      rest(next);
      return;
    }
    const startTime = performance.now();
    const step = now => {
      const elapsed = Math.max(0, (now - startTime) / 1000);
      const value = duration
        ? coastPosition(from, next, elapsed, duration)
        : settle(from, 0, next, elapsed).position;
      if (Math.abs(next - value) < .001) {
        rest(next);
        return;
      }
      paint(value);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function select(i) {
    const base = Math.round(position.current);
    const distance = wrap(i - base + Math.floor(count/2), count) - Math.floor(count/2);
    go(base + distance);
  }

  function advance(direction) {
    // During a throw the projected destination can be a full turn away.
    const base = Math.abs(goal.current - position.current) > 1
      ? Math.round(position.current) : goal.current;
    go(base + direction);
  }

  function start(e) {
    if (!e.isPrimary || e.button !== 0 || drag.current) return;
    const caught = Boolean(frame.current);
    stop();
    blockTap.current = caught;
    const points = [];
    recordPoint(points, e.clientX, e.timeStamp);
    drag.current = {id:e.pointerId, x:e.clientX, y:e.clientY, points, caught,
      origin:position.current, locked:false, stride:deck.current.firstElementChild.offsetWidth * 1.25};
    if (e.pointerType === 'mouse') e.target.setPointerCapture(e.pointerId);
  }

  function track(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !d.stride) return;
    const dx = d.x - e.clientX;
    const dy = d.y - e.clientY;
    recordPoint(d.points, e.clientX, e.timeStamp);
    if (!d.locked) {
      if (Math.max(Math.abs(dx),Math.abs(dy)) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        finish(e, true);
        return;
      }
      d.locked = true;
      blockTap.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = 'true';
    }
    paint(d.origin + dx / d.stride);
  }

  function finish(e, cancelled=false) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    if (!d.locked || cancelled) {
      if (d.caught || d.locked) go(Math.round(position.current));
      return;
    }
    recordPoint(d.points, e.clientX, e.timeStamp);
    const travel = (d.x - e.clientX) / d.stride;
    paint(d.origin + travel);
    const velocity = releaseSpeed(d.points, d.stride);
    const {target, duration} = release(position.current, velocity, travel, moving);
    if (tactile && target !== Math.round(d.origin)) pulse();
    go(target, duration);
  }

  return <section aria-label="Native app showcase" aria-roledescription="carousel" className="phone-show" data-brand={project.slug}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        advance(e.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className="shell showcase-inner">
      <div className="showcase-copy">
        <p className="eyebrow">{CROSS_PLATFORM_APPS.has(project.slug) ? 'Native iOS & Android' : 'Native iOS'} <i/> {current+1} of {count}</p>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {apps[announced].project.title}, {announced+1} of {count}
        </span>
        <div className="showcase-caption">
          <h2>{project.title}</h2>
          <p>{screen.caption}</p>
        </div>
        <div className="arrows">
          <button aria-label="Previous app" onClick={() => advance(-1)}><ArrowLeft /></button>
          <button aria-label="Next app" onClick={() => advance(1)}><ArrowRight /></button>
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
