import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { ArrowUpRight, Play } from 'lucide-react';
import BlurText from './BlurText';
import VideoBackground from './VideoBackground';

interface HeroSlideProps {
  key?: string;
  id: string;
  title: string;
  nickname?: string;
  subtitle: string;
  body: string | string[];
  highlights: string[];
  asset: string;
  showScanner?: boolean;
}

export default function HeroSlide({ id, title, nickname, subtitle, body, highlights, asset, showScanner }: HeroSlideProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id={id} ref={sectionRef} className="snap-section flex items-center justify-center relative bg-black">
      {/* Background Video */}
      <VideoBackground 
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
        className="opacity-40"
      />

      <div className="max-w-[1440px] mx-auto w-full px-8 lg:px-16 z-10 pt-[150px] flex flex-col items-center text-center">
        
        {/* Badge Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-1 py-1 flex items-center gap-2 mb-8"
        >
          <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold">
            New
          </span>
          <span className="text-white text-xs font-medium pr-3">
            {nickname || "Identity"} // {subtitle}
          </span>
        </motion.div>
        
        {/* Heading */}
        <BlurText 
          text={title}
          className="font-heading italic text-6xl md:text-7xl lg:text-[5.5rem] text-white leading-[0.8] max-w-4xl tracking-[-4px] mb-8"
          delay={100}
        />
        
        {/* Subtext */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="max-w-2xl mb-10"
        >
          {Array.isArray(body) ? (
            <div className="space-y-4">
              {body.map((p, i) => (
                <p key={i} className="text-white/70 font-body font-light text-sm md:text-base leading-tight">{p}</p>
              ))}
            </div>
          ) : (
            <p className="text-white/70 font-body font-light text-sm md:text-base leading-tight">
              {body}
            </p>
          )}
        </motion.div>
        
        {/* CTA Buttons */}
        <motion.div 
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-wrap justify-center gap-6 mb-16"
        >
          <button className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-white font-medium hover:scale-105 transition-transform">
            Get Started <ArrowUpRight size={18} />
          </button>
          <button className="flex items-center gap-2 text-white font-medium hover:opacity-70 transition-opacity">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <Play size={16} className="text-black fill-black" />
            </div>
            Watch the Film
          </button>
        </motion.div>
        
        {/* Partners Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-auto pb-8 pt-16 w-full"
        >
          <div className="flex flex-col items-center gap-8">
            <div className="liquid-glass rounded-full px-4 py-1.5 text-[10px] uppercase tracking-widest text-white/40">
              Trusted by the teams behind
            </div>
            <div className="flex flex-wrap justify-center gap-12 md:gap-16">
              {["Stripe", "Vercel", "Linear", "Notion", "Figma"].map((partner) => (
                <span key={partner} className="text-2xl md:text-3xl font-heading italic text-white/30 hover:text-white transition-colors cursor-default">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
