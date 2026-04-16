import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { ExternalLink } from 'lucide-react';
import VideoBackground from './VideoBackground';

interface MosaicSlideProps {
  key?: string;
  id: string;
  title: string;
  subtitle: string;
  body: string;
  projects: any[];
  asset: string;
}

export default function MosaicSlide({ id, title, subtitle, body, projects, asset }: MosaicSlideProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id={id} ref={sectionRef} className="snap-section flex items-center justify-center relative bg-black">
      {/* Background Video */}
      <VideoBackground 
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="opacity-20"
      />

      <div className="max-w-[1440px] mx-auto w-full h-full flex flex-col justify-center px-8 lg:px-16 z-10">
        
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="section-badge mb-4 inline-block">{id.toUpperCase()} // {subtitle}</span>
            <h2 className="section-heading">{title}</h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/40 max-w-md text-right hidden md:block text-sm font-body font-light"
          >
            {body}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 liquid-glass rounded-2xl p-8 relative overflow-hidden group"
          >
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="section-badge mb-4 inline-block">Featured Ecosystem</span>
                  <h3 className="text-3xl font-heading italic text-white mb-4 tracking-tighter">Systemic Optimization</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {projects.slice(0, 4).map((p, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02 }}
                      className="p-4 liquid-glass rounded-lg flex justify-between items-center group/item hover:bg-white/5 transition-colors"
                    >
                      <span className="text-xs font-bold text-white/80 font-body">{p.name}</span>
                      <span className="text-[10px] text-white/40 font-black font-body">LIVE</span>
                    </motion.div>
                  ))}
                </div>
             </div>
             <img 
               src={asset} 
               alt="Background" 
               className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-105 transition-transform duration-1000"
               referrerPolicy="no-referrer"
             />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="liquid-glass rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <span className="section-badge mb-4 inline-block">Creative Content</span>
              <h3 className="text-2xl font-heading italic text-white mb-6 tracking-tighter">Viral Education</h3>
              <div className="space-y-4">
                {projects.slice(4).map((p, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                    <span className="text-xs text-white/60 font-body font-light">{p.name}</span>
                    <ExternalLink size={12} className="text-white/40" />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 p-4 rounded-lg liquid-glass-strong text-center">
               <span className="text-[10px] font-black text-white uppercase tracking-widest italic font-body">Learn on TikTok Series</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
