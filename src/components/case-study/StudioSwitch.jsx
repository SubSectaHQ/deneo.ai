import './studio.css';
import { PanelsTopLeft, SlidersHorizontal, Smartphone } from 'lucide-react';

const workspaces = ['Studio', 'Command Centre', 'Staff portal'];
export function viewOptions(shots) {
  if (!shots.some(shot => workspaces.includes(shot.kind))) return [];
  return shots.filter((shot, i) => shots.findIndex(s => s.kind === shot.kind) === i);
}

export default function StudioSwitch({ views, active, onSelect }) {
  return <div className="studio-switch" role="group" aria-label="Choose project view">
    {views.map(({kind}) => {
      const Icon = kind === 'Web' ? PanelsTopLeft : kind === 'iPhone' ? Smartphone : SlidersHorizontal;
      return <button key={kind} type="button" aria-pressed={active === kind} onClick={() => onSelect(kind)}>
        <Icon aria-hidden="true" size={16}/>{kind === 'Web' ? 'Website' : kind}
      </button>;
    })}
  </div>;
}
