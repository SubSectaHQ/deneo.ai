import { MotionContext, pulse } from '@/components/layout/Motion';
import { useSearchParams } from 'react-router-dom';
import { useContext, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import StudioSwitch, { viewOptions } from './StudioSwitch';
import Shot from '@/components/ui/Shot';
import { PROJECT_SHOTS } from '@/lib/projectShots';

export default function ProjectGallery({ project }) {
  const shots = PROJECT_SHOTS[project.slug] ?? [];
  const [params] = useSearchParams();
  const { tactile } = useContext(MotionContext);
  const [index, setIndex] = useState(() => Math.max(0, shots.findIndex(s => s.name === params.get('screen'))));
  const dialog = useRef(null);
  const start = useRef(null);
  if (!shots.length) return null;
  const current = shots[index];
  const views = viewOptions(shots);
  const move = step => setIndex(n => (n + step + shots.length) % shots.length);
  function keys(e) {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  }
  const gestures = {
    onTouchStart(e) { start.current = e.touches.length === 1 ? e.touches[0] : null; },
    onTouchEnd(e) {
      if (!start.current) return;
      const dx = start.current.clientX - e.changedTouches[0].clientX;
      const dy = start.current.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.max(55, Math.abs(dy)*1.5)) {
        move(Math.sign(dx));
        if (tactile) pulse();
      }
      start.current = null;
    },
  };
  const controls = <div className="gallery-bar">
    <div aria-live="polite"><span className="eyebrow">{current.kind} <i/> {index+1} of {shots.length}</span>
      <p>{current.caption}</p>
    </div>
    {shots.length > 1 && <div className="arrows">
      <button onClick={() => move(-1)} aria-label="Previous screen"><ArrowLeft/></button>
      <button onClick={() => move(1)} aria-label="Next screen"><ArrowRight/></button>
    </div>}
  </div>;
  return <section className="gallery" aria-label={project.title + ' gallery'} onKeyDown={keys}>
    {views.length > 0 && <StudioSwitch views={views} active={current.kind}
      onSelect={kind => setIndex(shots.findIndex(shot => shot.kind === kind))}/>}
    <button className="preview" data-kind={current.kind} aria-label={'Enlarge ' + current.caption} onClick={() => dialog.current.showModal()} {...gestures}>
      <Shot key={current.name} name={current.name} alt={current.caption} eager objectPosition="center"/>
      <Maximize2/>
    </button>
    {controls}
    <div className="thumbs">{shots.map((s,i) =>
      <button key={s.name} aria-label={s.kind + ' — ' + s.caption} aria-pressed={i === index} onClick={() => setIndex(i)}>
        <Shot name={s.name} alt="" objectPosition="center"/>
      </button>)}</div>
    <dialog ref={dialog} aria-label={project.title + ' enlarged screenshot'}>
      <button className="close" onClick={() => dialog.current.close()} aria-label="Close gallery"><X/></button>
      <div className="big-shot" {...gestures}>
        <Shot key={current.name} name={current.name} alt={current.caption} eager objectPosition="center"/>
      </div>
      {controls}
    </dialog>
  </section>;
}
