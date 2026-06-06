import { useState } from 'react';

const SCREENSHOTS = [
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/398b1bc6e_msgains1.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/b458213d8_msgains2.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/a4fe3b7a8_msgains3.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/159e30f34_msgains4.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/ca4e2cf8e_msgains5.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/6bceb8263_msgains6.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/7ad85a2eb_msgains7.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/baded5adc_msgains8.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/91753fdb0_msgains9.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/f56d13186_msgains10.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/8798f1923_msgains11.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/0e8118ac1_msgains12.png',
  'https://media.base44.com/images/public/6a2115025d0d26c68b54b819/0475f5fae_msgains13.png',
];

export default function MsgainsRichMockup() {
  const [active, setActive] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col bg-[#0a0a0a] overflow-hidden">
      {/* Main image */}
      <div className="flex-1 overflow-hidden relative">
        <img
          key={active}
          src={SCREENSHOTS[active]}
          alt={`Msgains screenshot ${active + 1}`}
          className="w-full h-full object-contain object-top"
        />
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-1 p-1.5 bg-[#111] border-t border-pink-900/30 overflow-x-auto flex-shrink-0">
        {SCREENSHOTS.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 w-10 h-7 rounded overflow-hidden border transition-all ${
              i === active ? 'border-pink-400 opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
            }`}
          >
            <img src={src} alt="" className="w-full h-full object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}