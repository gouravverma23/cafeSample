import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './ImageWithFallback';
import { siteConfig } from '../config/site';

export function StorySection() {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-16%', '16%']);

  const pillars = [
    { num: '01', title: 'Estate Direct Trade', desc: 'Sourced from multi-generational shade-grown lots in Chikmagalur.' },
    { num: '02', title: 'Weekly Micro-Roasts', desc: 'Crafted in small batches to preserve floral brightness and natural sweetness.' },
    { num: '03', title: 'Fresh 4-Hr Viennoiserie', desc: 'Hand-laminated using Normandy butter, baked fresh throughout the day.' },
  ];

  return (
    <section id="story" className="py-16 md:py-24 bg-[#F6F1E7]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Visual Documentary (Parallax preserved) */}
          <div className="lg:col-span-5 relative">
            <div
              ref={imageContainerRef}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg bg-[#EFE9DC] border border-[#E6DEC8]"
            >
              <motion.div
                style={{ y: imageY }}
                className="absolute inset-x-0 -top-[25%] h-[150%] will-change-transform"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000"
                  alt="Barista brewing manual V60 pour over"
                  fallbackTitle="Barista Craft"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#1D241E]/85 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-7 text-white">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#E5B778] font-semibold">
                  The Roaster's Craft
                </span>
                <span className="font-serif text-xl font-medium mt-1">
                  Small-batch drum roasted weekly
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Concise Editorial Story */}
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.14em] text-[#C68E47] font-semibold mb-2">
              Our Philosophy
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1D241E] leading-tight mb-4 text-balance">
              Brewed with intention. Served with stillness.
            </h2>

            <p className="text-[#686459] text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              {siteConfig.name} was conceived as an antidote to rush. We celebrate single-origin Indian Arabica, precision water chemistry, and the quiet ritual of slowing down.
            </p>

            {/* 3 Concise Pillars */}
            <div className="grid sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="bg-[#FFFDF9] border border-[#E6DEC8] rounded-2xl p-5 space-y-2.5 shadow-2xs hover:shadow-sm transition-shadow"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EFE9DC] font-serif text-xs font-bold text-[#223826] tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-sm font-bold text-[#1D241E]">
                    {pillar.title}
                  </h3>
                  <p className="text-[#686459] text-xs leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
