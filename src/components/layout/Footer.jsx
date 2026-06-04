import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(59,130,246,0.08)] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="https://media.base44.com/images/public/6a2115025d0d26c68b54b819/4be07ad1c_IMG_4693.png"
            alt="DENEO.AI"
            className="h-5 w-auto object-contain brightness-0 invert opacity-50"
          />
          <span className="text-xs text-[#475569] font-mono tracking-wider">
            © 2026
          </span>
        </div>

        <div className="flex items-center gap-1 font-mono text-[10px] text-[#475569]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-glow inline-block mr-1.5" />
          SYSTEMS OPERATIONAL
        </div>

        <div className="flex items-center gap-6">
          {['Systems', 'About', 'Contact'].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="text-[11px] text-[#475569] hover:text-[#94A3B8] transition-colors tracking-wider uppercase"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}