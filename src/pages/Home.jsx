import { motion } from 'framer-motion';
import GlobalLayout from '../components/layout/GlobalLayout';
import HeroSection from '../components/hero/HeroSection';
import WhatIBuild from '../components/home/WhatIBuild';
import ProjectEcosystem from '../components/home/ProjectEcosystem';
import CommandButton from '../components/ui/CommandButton';

export default function Home() {
  return (
    <GlobalLayout>
      <HeroSection />
      <WhatIBuild />
      <ProjectEcosystem />

      {/* CTA */}
      <section className="px-6 py-32 border-t border-[rgba(59,130,246,0.06)]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight leading-tight">
              Got a problem<br />
              <span className="text-gradient">that needs solving?</span>
            </h2>
            <p className="text-lg text-[#64748B] mb-10 leading-relaxed max-w-xl mx-auto">
              I build practical systems — automation workflows, operational platforms,
              and AI-assisted tools that work reliably in the real world.
            </p>
            <CommandButton label="Start a Conversation" to="/contact" variant="primary" size="lg" />
          </motion.div>
        </div>
      </section>
    </GlobalLayout>
  );
}