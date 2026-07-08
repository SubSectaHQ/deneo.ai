import { motion } from 'framer-motion';

export default function ProjectGallery({ gallery }) {
  if (!gallery || gallery.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="px-6 py-16 border-b border-[rgba(255,255,255,0.05)]"
    >
      <div className="max-w-5xl mx-auto">
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase block mb-8">
          Gallery
        </span>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((img, i) => (
            <div key={i} className="rounded-lg overflow-hidden border border-[rgba(59,130,246,0.1)]">
              <img
                src={img.url}
                alt={img.alt || img.caption || ''}
                loading="lazy"
                width={640}
                height={360}
                className="w-full object-cover aspect-video bg-muted"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.style.display = 'none';
                }}
              />
              {img.caption && (
                <p className="px-4 py-2 text-xs text-[#475569]">{img.caption}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}