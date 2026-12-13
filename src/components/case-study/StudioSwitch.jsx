import './studio.css';
import { PanelsTopLeft, SlidersHorizontal } from 'lucide-react';

export default function StudioSwitch({ studio, onSelect }) {
  return <div className="studio-switch" role="group" aria-label="Choose project view">
    <button type="button" aria-pressed={!studio} onClick={() => onSelect(false)}>
      <PanelsTopLeft aria-hidden="true" size={16}/> Website
    </button>
    <button type="button" aria-pressed={studio} onClick={() => onSelect(true)}>
      <SlidersHorizontal aria-hidden="true" size={16}/> Studio
    </button>
  </div>;
}
