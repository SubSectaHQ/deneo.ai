import Wordmark from '@/components/Wordmark';
import { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from 'lucide-react';
import { MotionContext, pulse } from './layout/Motion';
import { PROJECT_SHOTS, heroShot } from '@/lib/projectShots';
import Shot from './ui/Shot';
import './showreel.css';

const sequence = [
  ['subsecta-arts', 'Artists build a stage of their own.', 'iPhone'],
  ['xertos', 'One class plan, from the front desk to the gym floor.', 'Gym display'],
  ['emma-beyond-borders', 'Plan the trip. Publish the guide.', 'Studio'],
  ['rugby-league-takeover', 'Run a week of rugby league in Las Vegas.', 'Command Centre'],
  ['next-gen-beatbox', 'Follow the battle from wildcard to final.', 'Web'],
  ['boblet', 'Track each piece of gear from hire to return.', 'iPhone'],
  ['aftermath-events', 'Give a local DJ the opening set.', 'Web'],
];
const duration = 5200;
const number = n => String(n).padStart(2,'0');

export default function Showreel({ projects }) {
  const { moving } = useContext(MotionContext);
  const [open, setOpen] = useState(false);
  const clips = sequence.flatMap(([slug,line,kind]) => {
    const project = projects.find(p => p.slug === slug);
    if (!project) return [];
    const shots = PROJECT_SHOTS[slug];
    const lead = heroShot(slug);
    const detail = shots.find(s => s.kind === kind && s.name !== lead.name) ?? shots[1];
    return [{ project, lead, detail, line }];
  });
  if (!clips.length) return null;
  return <>
    <button className="watch" onClick={() => setOpen(true)} aria-haspopup="dialog">
      <span><Play size={14} fill="currentColor" aria-hidden="true"/></span>
      {moving ? 'Play showreel' : 'View showreel'}
    </button>
    {open && <Player clips={clips} close={() => setOpen(false)} />}
  </>;
}

function Player({ clips, close }) {
  const { moving, tactile } = useContext(MotionContext);
  const box = useRef(null);
  const bar = useRef(null);
  const touch = useRef(null);
  const elapsed = useRef(0);
  const [index, setIndex] = useState(0);
  const [playing, play] = useState(moving);
  const [ended, end] = useState(false);
  const {project, lead, detail, line} = clips[index];
  const count = clips.length;
  const jump = next => {
    elapsed.current = 0;
    bar.current?.style.setProperty('--played', '0');
    end(false);
    setIndex((next+count)%count);
  };
  const toggle = () => {
    if (ended) jump(0);
    play(!playing);
  };
  useEffect(() => {
    const dialog = box.current;
    dialog.showModal();
    return () => { dialog.close(); };
  }, []);
  useEffect(() => {
    if (!playing) return;
    let raf, previous;
    const frame = now => {
      if (!document.hidden && previous) elapsed.current += Math.min(now-previous,100);
      previous = now;
      bar.current?.style.setProperty('--played', String(Math.min(1, elapsed.current / duration)));
      if (elapsed.current < duration) raf = requestAnimationFrame(frame);
      else if (index < count-1) {
        elapsed.current = 0;
        setIndex(index+1);
      } else { play(false); end(true); }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing, index, count]);
  const Icon = ended ? RotateCcw : playing ? Pause : Play;
  return <dialog ref={box} className="reel" aria-label="Project showreel" onCancel={close}
    onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        jump(index + (e.key === 'ArrowRight' ? 1 : -1));
      }
    }}>
    <div className="reel-layout" data-playing={playing} data-brand={project.slug}>
      <div className="reel-head"><span className="eyebrow"><Wordmark width={120}/> <i/> Showreel</span>
        <button onClick={close} aria-label="Close showreel"><X/></button>
      </div>
      <div className="reel-track">{clips.map(({project:p},i) =>
        <button aria-label={'Jump to '+p.title} key={p.slug} aria-current={index===i?'step':undefined} onClick={() => jump(i)}>
          <span><i ref={i===index ? bar : null} data-complete={i<index} key={i===index?'now':'rest'}/></span>
        </button>)}</div>
      <div className="reel-scene" key={project.slug}
        onTouchStart={e => {touch.current=e.touches.length===1 ? e.touches[0] : null;}}
        onTouchCancel={() => {touch.current=null;}}
        onTouchEnd={e => {
          if (!touch.current) return;
          const dx=touch.current.clientX-e.changedTouches[0].clientX;
          const dy=touch.current.clientY-e.changedTouches[0].clientY;
          touch.current=null;
          if (Math.abs(dx)>Math.max(48,Math.abs(dy)*1.5)) {
            jump(index+Math.sign(dx));
            if (tactile) pulse();
          }
        }}>
        <div className="reel-text" aria-live={playing?'off':'polite'}>
          <div className="eyebrow">{number(index+1)} / {number(count)} <i/> {project.category}</div>
          <h2>{project.title}</h2>
          <p>{line}</p>
        </div>
        <div className="reel-stage" data-phone={detail.kind==='iPhone'}>
          <Shot name={lead.name} alt={lead.caption} eager/>
          <Shot name={detail.name} alt={detail.caption} eager/>
        </div>
      </div>
      <div className="reel-controls">
        <button aria-label="Previous project" onClick={() => jump(index-1)}><ChevronLeft/></button>
        <button aria-label={ended?'Replay':playing?'Pause showreel':'Resume showreel'} onClick={toggle}><Icon size={18} fill="currentColor"/></button>
        <button aria-label="Next project" onClick={() => jump(index+1)}><ChevronRight/></button>
        <Link className="plain-link" to={'/systems/'+project.slug+'?screen='+detail.name}>View project <ArrowUpRight/></Link>
      </div>
    </div>
  </dialog>;
}
