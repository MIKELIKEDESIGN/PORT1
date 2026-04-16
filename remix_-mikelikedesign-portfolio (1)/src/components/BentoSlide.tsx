import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { TrendingUp, Users, Heart, ShieldCheck } from 'lucide-react';
import VideoBackground from './VideoBackground';

interface BentoSlideProps {
  key?: string;
  id: string;
  title: string;
  subtitle: string;
  body: string | string[];
  metrics?: any[];
  highlights?: string[];
  asset: string;
}

export default function BentoSlide({ id, title, subtitle, body, metrics, highlights, asset }: BentoSlideProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id={id} ref={sectionRef} className="snap-section flex items-center justify-center relative bg-black">
      {/* Background Video (Desaturated) */}
      <VideoBackground 
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        desaturated
        className="opacity-20"
      />

      <div className="max-w-[1440px] mx-auto w-full h-full flex flex-col justify-center px-8 lg:px-16 z-10">
        
        <div className="mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-badge mb-4 inline-block"
          >
            {id.toUpperCase()} // {subtitle}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-heading"
          >
            {title}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-4 md:grid-rows-2 gap-6 h-full max-h-[70vh]">
          {/* Main Content Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-2 md:row-span-2 liquid-glass rounded-2xl p-8 flex flex-col justify-between overflow-hidden relative group"
          >
            <div className="z-10">
              <div className="w-12 h-12 rounded-full liquid-glass-strong flex items-center justify-center mb-6">
                <TrendingUp className="text-white" size={20} />
              </div>
              <p className="text-xl md:text-2xl font-body font-light mb-6 leading-relaxed text-white/90">
                {Array.isArray(body) ? body[0] : body}
              </p>
              <div className="flex flex-wrap gap-2">
                {highlights?.map((h, i) => (
                  <span key={i} className="section-badge">
                    {h}
                  </span>
                ))}
              </div>
            </div>
            <img 
              src={asset} 
              alt="Background" 
              className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-700 grayscale"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Metrics Cards */}
          {metrics?.map((metric, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="liquid-glass rounded-2xl p-6 flex flex-col justify-between hover:bg-white/5 transition-colors"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-body">{metric.platform}</span>
                  <div className="w-10 h-10 rounded-full liquid-glass-strong flex items-center justify-center">
                    {metric.platform === 'TikTok' && <Users size={14} className="text-white" />}
                    {metric.platform === 'Threads' && <Heart size={14} className="text-white" />}
                    {metric.platform === 'Lemon8' && <ShieldCheck size={14} className="text-white" />}
                  </div>
                </div>
                <div className="text-3xl font-heading italic text-white mb-1">{metric.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-body mb-4">{metric.label}</div>
              </div>
              <p className="text-[11px] text-white/50 font-body font-light leading-relaxed line-clamp-2">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
