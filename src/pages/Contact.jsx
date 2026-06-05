import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import PremiumContactForm from '../components/contact/PremiumContactForm';

export default function Contact() {
  useEffect(() => {
    trackPageView('/contact');
  }, []);

  return (
    <GlobalLayout>
      <div className="min-h-screen px-6 pt-32 pb-24 relative">
        {/* Background elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              Contact
            </span>
            <h1 className="mt-6 text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Let's start <span className="text-gradient">building.</span>
            </h1>
            <p className="mt-5 text-lg text-[#94A3B8] leading-relaxed max-w-lg font-light">
              Tell me about your project. I review serious inquiries personally.
            </p>
          </motion.div>

          {/* Premium form */}
          <PremiumContactForm />
        </div>
      </div>
    </GlobalLayout>
  );
}
