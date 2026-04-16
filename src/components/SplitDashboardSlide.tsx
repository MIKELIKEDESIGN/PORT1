import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { CheckCircle2, Layout, Sparkles } from 'lucide-react';
import VideoBackground from './VideoBackground';

interface SplitDashboardSlideProps {
  key?: string;
  id: string;
  title: string;
  subtitle: string;
  body: string[];
  highlights: string[];
  asset: string;
}

export default function SplitDashboardSlide({ id, title, subtitle, body, highlights, asset }: SplitDashboardSlideProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id={id} ref={sectionRef} className="snap-section flex items-center justify-center relative bg-black">
      {/* Background Video */}
      <VideoBackground 
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        className="opacity-20"
      />

      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-10 gap-16 items-center px-8 lg:px-16 z-10">
        
        <div className="lg:col-span-6 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <span className="section-badge mb-4 inline-block">
              {id.toUpperCase()} // {subtitle}
            </span>
            <h2 className="section-heading">
              {title}
            </h2>
          </motion.div>

          <div className="space-y-6">
            {body.map((text, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 group"
              >
                <div className="mt-1.5 flex-shrink-0">
                  <div className="w-5 h-5 rounded-full liquid-glass-strong flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                </div>
                <p className="text-white/60 leading-relaxed text-sm font-body font-light">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            {highlights.map((h, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg liquid-glass"
              >
                <Sparkles size={14} className="text-white/60" />
                <span className="text-[10px] uppercase tracking-widest text-white/80 font-bold font-body">{h}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 perspective-[1500px]">
          <motion.div 
            initial={{ opacity: 0, rotateY: 20 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 1 }}
            className="relative w-full aspect-[4/3] liquid-glass rounded-2xl p-4 group"
          >
            <div className="w-full h-full rounded-[8px] overflow-hidden relative bg-white/5 border border-dashed border-white/20 flex items-center justify-center">
              <div className="text-center z-10">
                <Layout size={32} className="text-white/40 mx-auto mb-4" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-bold font-body">
                  {id === 's4' ? 'Affiliate_Strategy.xls' : 'Design_Portfolio.pdf'}
                </span>
              </div>
              
              <img 
                src={asset} 
                alt={title} 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-0 group-hover:opacity-40 transition-all duration-1000 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
