/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contentData } from './data/contentData';
import Navbar from './components/Navbar';
import HeroSlide from './components/HeroSlide';
import BentoSlide from './components/BentoSlide';
import SplitDashboardSlide from './components/SplitDashboardSlide';
import MosaicSlide from './components/MosaicSlide';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Force scroll to top on refresh
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    // Subtle background parallax or ambient effects could go here
    const ctx = gsap.context(() => {
      // Global ambient animation
      gsap.to(".ambient-glow", {
        opacity: 0.5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 2
      });

      // Strict Snap behavior
      ScrollTrigger.create({
        snap: {
          snapTo: 1 / (contentData.length - 1),
          duration: { min: 0.2, max: 0.5 },
          delay: 0.1,
          ease: "power1.inOut"
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const sections = contentData.map(d => ({ id: d.id, title: d.title }));

  return (
    <main className="relative bg-black text-white selection:bg-white selection:text-black">
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="ambient-glow absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white/5 blur-[120px] rounded-full" />
        <div className="ambient-glow absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[120px] rounded-full" />
      </div>

      <Navbar sections={sections} />

      <div className="relative z-10">
        {contentData.map((data) => {
          switch (data.type) {
            case 'hero':
              return (
                <HeroSlide 
                  key={data.id}
                  id={data.id}
                  title={data.title}
                  nickname={data.nickname}
                  subtitle={data.subtitle}
                  body={data.body}
                  highlights={data.highlights}
                  asset={data.asset}
                  showScanner={data.id === 's1' || data.id === 's3'}
                />
              );
            case 'bento':
              return (
                <BentoSlide 
                  key={data.id}
                  id={data.id}
                  title={data.title}
                  subtitle={data.subtitle}
                  body={data.body}
                  metrics={data.metrics}
                  highlights={data.highlights}
                  asset={data.asset}
                />
              );
            case 'split':
              return (
                <SplitDashboardSlide 
                  key={data.id}
                  id={data.id}
                  title={data.title}
                  subtitle={data.subtitle}
                  body={data.body as string[]}
                  highlights={data.highlights}
                  asset={data.asset}
                />
              );
            case 'mosaic':
              return (
                <MosaicSlide 
                  key={data.id}
                  id={data.id}
                  title={data.title}
                  subtitle={data.subtitle}
                  body={data.body as string}
                  projects={data.projects}
                  asset={data.asset}
                />
              );
            default:
              return null;
          }
        })}
      </div>

      {/* Footer / Contact Overlay */}
      <footer className="fixed bottom-0 left-0 w-full h-[40px] px-10 z-[100] flex items-center justify-between font-body text-[10px] font-bold tracking-widest text-white/40 border-t border-white/5 bg-black/80 backdrop-blur-xl">
        <div>&copy; 2026 STUDIO &mdash; ALL RIGHTS RESERVED</div>
        <div className="flex gap-8">
          <span>PRIVACY</span>
          <span>TERMS</span>
          <span className="text-white/60">CONTACT</span>
        </div>
      </footer>
    </main>
  );
}
