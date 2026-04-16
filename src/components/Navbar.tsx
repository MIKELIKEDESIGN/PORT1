import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/src/lib/utils';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  sections: { id: string; title: string }[];
}

export default function Navbar({ sections }: NavbarProps) {
  const [activeSection, setActiveSection] = React.useState(sections[0].id);

  useEffect(() => {
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: `#${section.id}`,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveSection(section.id),
        onEnterBack: () => setActiveSection(section.id),
      });
    });
  }, [sections]);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3 flex justify-between items-center pointer-events-none">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-12 h-12 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-heading italic text-black font-bold text-xl">
            M
          </div>
        </div>
      </div>

      {/* Center: Nav Links */}
      <div className="hidden md:flex items-center gap-1.5 liquid-glass rounded-full px-1.5 py-1 pointer-events-auto">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={cn(
              "px-3 py-2 text-sm font-medium transition-all duration-300 rounded-full font-body",
              activeSection === section.id 
                ? "text-white bg-white/10" 
                : "text-white/60 hover:text-white"
            )}
          >
            {section.title.split(' ')[0]}
          </a>
        ))}
      </div>

      {/* Right: CTA */}
      <div className="pointer-events-auto">
        <button className="bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium flex items-center gap-1 hover:scale-105 transition-transform">
          Get Started <ArrowUpRight size={16} />
        </button>
      </div>
    </nav>
  );
}
