'use client';

import { motion } from 'framer-motion';
import { getTechIcon } from '@/utils/techIcons';

interface SpecialtyCardProps {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
}

export default function SpecialtyCard({
  title,
  description,
  tags,
  icon,
}: SpecialtyCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
      }}
      whileHover={{
        y: -12,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      className="bg-[#121318]/90 backdrop-blur-md p-7 rounded-2xl border border-white/10 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden shadow-lg hover:shadow-primary/10"
    >
      {/* Soft hover glow effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500 pointer-events-none" />

      <div className="mb-6 relative z-10 flex items-center justify-between">  
        <div className="w-12 h-12 bg-linear-to-br from-primary/20 to-purple-500/10 border border-primary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <span className="text-[11px] font-mono text-white/30 group-hover:text-primary/70 transition-colors">
          {tags.length} Tools
        </span>
      </div>

      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-white/75 text-xs md:text-sm leading-relaxed mb-6 font-normal">{description}</p>
      
      <div className="flex flex-wrap gap-2">
        {tags.map((tag: string) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] bg-white/5 group-hover:bg-white/10 text-white/90 px-2.5 py-1.5 rounded-lg border border-white/10 group-hover:border-primary/30 transition-all duration-300"
          >
            {getTechIcon(tag)}
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
