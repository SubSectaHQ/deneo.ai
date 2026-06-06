import { useState } from 'react';

const SCREENSHOTS = [
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/428d42180_image.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/2a506e391_image.png',
];

export default function RugbyRichMockup() {
  const [active, setActive] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col bg-[#0a0a0a] overflow-hidden">
      <div className="flex-1 overflow-hidden">
        <img
          key={active}
          src={SCREENSHOTS[active]}
          alt={`Rugby screenshot ${active + 1}`}
          className="w-full h-full object-contain object-top"
        />
      </div>

      {SCREENSHOTS.length > 1 && (
        <div className="flex gap-1 p-1.5 bg-[#111] border-t border-rose-900/30 overflow-x-auto flex-shrink-0">
          {SCREENSHOTS.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex-shrink-0 w-10 h-7 rounded overflow-hidden border transition-all ${
                i === active ? 'border-rose-400 opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
              }`}
            >
              <img src={src} alt="" className="w-full h-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}