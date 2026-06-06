import { useState } from 'react';

const SCREENSHOTS = [
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/6d49a9d43_chookshed1.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/37e7a296c_chookshed2.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/477945adc_chookshed3.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/2dadee338_chookshed4.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/eca195aed_chookshed5.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/9cfe3be7c_chookshed6.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/d7bda7247_chookshed7.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/7d7e8f841_chookshed8.png',
];

export default function ChookshedRichMockup() {
  const [active, setActive] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col bg-[#0a0a0a] overflow-hidden">
      {/* Main image */}
      <div className="flex-1 overflow-hidden relative">
        <img
          key={active}
          src={SCREENSHOTS[active]}
          alt={`Chookshed screenshot ${active + 1}`}
          className="w-full h-full object-contain object-top"
        />
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-1 p-1.5 bg-[#111] border-t border-amber-900/30 overflow-x-auto flex-shrink-0">
        {SCREENSHOTS.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 w-10 h-7 rounded overflow-hidden border transition-all ${
              i === active ? 'border-amber-400 opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
            }`}
          >
            <img src={src} alt="" className="w-full h-full object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}