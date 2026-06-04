import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const APPROACH = [
  {
    number: '01',
    title: 'Design the data model first',
    desc: 'The database schema is the most important decision in any project. Get it wrong and every feature that follows is harder.',
  },
  {
    number: '02',
    title: 'Reliability is a constraint, not a feature',
    desc: 'Systems that break under pressure are prototypes. I design for failure from the start, not as an afterthought.',
  },
  {
    number: '03',
    title: 'Automation needs guardrails',
    desc: 'A workflow that cannot be audited or overridden is a liability. Logging, error handling, and clear control points are non-negotiable.',
  },
  {
    number: '04',
    title: 'Simplicity is the product decision',
    desc: 'Good architecture is invisible. The right abstraction makes the system work without the team having to work around it.',
  },
];

const STACK = [
  'React', 'TypeScript', 'JavaScript', 'Node.js',
  'C#', 'PostgreSQL', 'CSS', 'Cloud infrastructure',
];

export default function About() {
  useEffect(() => {
    trackPageView('/about');
  }, []);

  return (
    <GlobalLayout>
      <div className="min-h-screen pt-32 pb-32 relative">
        {/* Background elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">

          {/* Hero section */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-32"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              About
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-8">
              Deneo.
            </h1>
            <p className="text-2xl text-[#94A3B8] font-light mb-12">
              Systems Builder.
            </p>

            <div className="grid md:grid-cols-[1fr_1fr] gap-16 items-start mb-20">
              <div className="space-y-6 text-[#94A3B8] leading-relaxed text-base font-light">
                <p>
                  I build software for people who actually need it to work.
                </p>
                <p>
                  Most of my projects start because existing tools don't quite fit the
                  way real operators work. Rather than forcing teams to adapt to software,
                  I prefer building systems around the workflow itself.
                </p>
                <p>
                  Over the last five years I've built ticketing platforms, scanner infrastructure,
                  business automation tools, community platforms, studio management software,
                  and digital products for operational teams.
                </p>
                <p>
                  I enjoy solving complicated problems and making them feel simple.
                </p>
              </div>

              {/* Profile card */}
               <motion.div 
                 initial={{ opacity: 0, y: 24 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.6, delay: 0.2 }}
                 className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 glass-elevated rounded-2xl p-8 space-y-8"
               >
                 <div>
                   <p className="font-mono text-[9px] text-blue-400 tracking-widest uppercase mb-6 font-bold">Profile</p>
                   <div className="space-y-4">
                     {[
                       { label: 'Experience', value: '5+ Years', color: 'text-blue-300' },
                       { label: 'Based in', value: 'Australia', color: 'text-cyan-300' },
                       { label: 'Focus', value: 'Event Tech · Automation', color: 'text-emerald-300' },
                       { label: 'Status', value: 'Available', color: 'text-emerald-400' },
                     ].map((item) => (
                       <div key={item.label} className="flex items-center justify-between">
                         <span className="font-mono text-[10px] text-[#475569] tracking-widest uppercase">{item.label}</span>
                         <span className={`text-sm font-semibold ${item.color}`}>{item.value}</span>
                       </div>
                     ))}
                   </div>
                 </div>

                 <div className="pt-8 border-t border-[rgba(59,130,246,0.2)]">
                   <p className="font-mono text-[9px] text-blue-400 tracking-widest uppercase mb-5 font-bold">Tech Stack</p>
                   <div className="flex flex-wrap gap-2">
                     {STACK.map((tech, i) => {
                       const colors = [
                         'bg-blue-500/15 text-blue-300',
                         'bg-cyan-500/15 text-cyan-300',
                         'bg-emerald-500/15 text-emerald-300',
                         'bg-violet-500/15 text-violet-300',
                         'bg-indigo-500/15 text-indigo-300',
                         'bg-amber-500/15 text-amber-300',
                         'bg-rose-500/15 text-rose-300',
                         'bg-pink-500/15 text-pink-300',
                       ];
                       const colorClass = colors[i % colors.length];
                       return (
                         <span key={tech} className={`px-3 py-1.5 rounded-full ${colorClass} text-xs font-semibold`}>
                           {tech}
                         </span>
                       );
                     })}
                   </div>
                 </div>
               </motion.div>
            </div>
          </motion.div>

          {/* Engineering approach */}
           <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
             className="mt-32"
           >
             <div className="mb-16">
               <p className="font-mono text-[10px] text-[#334155] tracking-[0.25em] uppercase mb-4">
                 How I approach engineering
               </p>
               <p className="text-xl text-white font-semibold leading-relaxed max-w-2xl">
                 Architecture that makes systems reliable and teams productive.
               </p>
             </div>

             <div className="grid md:grid-cols-2 gap-8">
               {APPROACH.map((point, i) => {
                 const colors = [
                   { bg: 'from-blue-500/10 to-cyan-500/10', border: 'border-blue-500/20', accent: 'text-blue-400' },
                   { bg: 'from-emerald-500/10 to-teal-500/10', border: 'border-emerald-500/20', accent: 'text-emerald-400' },
                   { bg: 'from-violet-500/10 to-indigo-500/10', border: 'border-violet-500/20', accent: 'text-violet-400' },
                   { bg: 'from-amber-500/10 to-orange-500/10', border: 'border-amber-500/20', accent: 'text-amber-400' },
                 ];
                 const color = colors[i];

                 return (
                   <motion.div
                     key={i}
                     initial={{ opacity: 0, y: 16 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1, duration: 0.5 }}
                     className={`bg-gradient-to-br ${color.bg} border ${color.border} rounded-2xl p-8 backdrop-blur-sm hover:border-opacity-50 transition-all duration-300 group hover:shadow-lg`}
                   >
                     <span className={`inline-block px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.05)] ${color.accent} font-mono text-[9px] tracking-widest uppercase mb-6 font-bold`}>
                       {point.number}
                     </span>
                     <h3 className="text-lg font-bold text-white leading-snug mb-4 tracking-tight">{point.title}</h3>
                     <p className="text-[#94A3B8] text-sm leading-relaxed">{point.desc}</p>
                   </motion.div>
                 );
               })}
             </div>
           </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-28 border-t border-[rgba(255,255,255,0.05)] pt-20"
          >
            <p className="text-[#475569] text-base leading-relaxed max-w-md mb-8">
              If you have a system that needs to be designed properly — not just shipped — I'd like to hear about it.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 text-white text-sm font-medium hover:text-[#94A3B8] transition-colors duration-200"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </motion.div>

        </div>
      </div>
    </GlobalLayout>
  );
}