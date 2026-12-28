import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowDown, ArrowUpRight, MessageSquare, MapPin, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';

const TOTAL_FRAMES = 180;

interface Chapter {
  id: string;
  label: string;
  startProgress: number;
  endProgress: number;
  frame: number;
}

const CHAPTERS: Chapter[] = [
  { id: 'origin', label: 'Beans', startProgress: 0.0, endProgress: 0.22, frame: 1 },
  { id: 'grind', label: 'Grind', startProgress: 0.26, endProgress: 0.48, frame: 60 },
  { id: 'pour', label: 'Brew', startProgress: 0.52, endProgress: 0.75, frame: 120 },
  { id: 'cup', label: 'Cup', startProgress: 0.78, endProgress: 1.0, frame: 180 },
];

export function HeroScrollAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const loadedSetRef = useRef<Set<number>>(new Set());
  
  const [loadCount, setLoadCount] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [currentFrameIndex, setCurrentFrameIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const animationFrameIdRef = useRef<number | null>(null);
  const playRafIdRef = useRef<number | null>(null);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappPrefilledMessage)}`;

  // Formatter for frame paths
  const getFrameUrl = (idx: number) => {
    const frameNum = String(idx + 1).padStart(3, '0');
    return `/clipframes/ezgif-frame-${frameNum}.jpg`;
  };

  // Find nearest loaded frame index to guarantee zero visual blackouts
  const getNearestLoadedIndex = useCallback((targetIdx: number): number => {
    if (loadedSetRef.current.has(targetIdx)) {
      return targetIdx;
    }
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = targetIdx - offset;
      if (prev >= 0 && loadedSetRef.current.has(prev)) return prev;
      const next = targetIdx + offset;
      if (next < TOTAL_FRAMES && loadedSetRef.current.has(next)) return next;
    }
    return 0;
  }, []);

  // Draw a frame to canvas with aspect-ratio cover & high-DPI
  const renderFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const bestIdx = getNearestLoadedIndex(frameIdx);
    const img = imagesRef.current[bestIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const width = canvas.width;
    const height = canvas.height;

    // Cover calculations
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imgAspect) {
      drawHeight = width / imgAspect;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgAspect;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [getNearestLoadedIndex]);

  // Adjust canvas resolution for Retina displays
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const newWidth = Math.round(rect.width * dpr);
    const newHeight = Math.round(rect.height * dpr);

    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;
      renderFrame(currentFrameIndex);
    }
  }, [currentFrameIndex, renderFrame]);

  // Image preloading strategy (first frame immediately, then priority batch, then rest)
  useEffect(() => {
    let isCancelled = false;

    const loadImage = (idx: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        if (imagesRef.current[idx]) {
          return resolve(imagesRef.current[idx]!);
        }
        const img = new Image();
        img.src = getFrameUrl(idx);
        img.onload = () => {
          if (isCancelled) return;
          imagesRef.current[idx] = img;
          loadedSetRef.current.add(idx);
          setLoadCount((prev) => prev + 1);
          if (idx === 0) {
            renderFrame(0);
          }
          resolve(img);
        };
        img.onerror = reject;
      });
    };

    // 1. First frame immediately
    loadImage(0).then(() => {
      if (isCancelled) return;
      resizeCanvas();
    });

    // 2. High priority key frames (chapters)
    const priorityIndices = [0, 59, 119, 179, 15, 30, 45, 75, 90, 105, 135, 150, 165];
    priorityIndices.forEach((idx) => {
      if (idx < TOTAL_FRAMES) loadImage(idx);
    });

    // 3. Batched queue for all other frames
    const remainingIndices: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!priorityIndices.includes(i)) {
        remainingIndices.push(i);
      }
    }

    // Concurrent loader
    const concurrency = 6;
    let cur = 0;
    const loadNext = () => {
      if (isCancelled || cur >= remainingIndices.length) return;
      const idx = remainingIndices[cur++];
      loadImage(idx).finally(() => {
        loadNext();
      });
    };

    for (let c = 0; c < concurrency; c++) {
      loadNext();
    }

    return () => {
      isCancelled = true;
    };
  }, [resizeCanvas, renderFrame]);

  // Listen to window resize
  useEffect(() => {
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  // Handle on-scroll frame calculation
  useEffect(() => {
    const handleScroll = () => {
      if (isPlaying) return; // scroll driven is paused when auto-playing
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollable = rect.height - viewportHeight;

      if (totalScrollable <= 0) return;

      // Calculate progress between 0 and 1
      const rawProgress = -rect.top / totalScrollable;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));

      setProgress(clampedProgress);

      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(clampedProgress * (TOTAL_FRAMES - 1)))
      );

      setCurrentFrameIndex(targetFrame);

      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      animationFrameIdRef.current = requestAnimationFrame(() => {
        renderFrame(targetFrame);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [renderFrame, isPlaying]);

  // Auto-play animation feature
  useEffect(() => {
    if (!isPlaying) {
      if (playRafIdRef.current) cancelAnimationFrame(playRafIdRef.current);
      return;
    }

    let startTimestamp: number | null = null;
    const duration = 6500; // 6.5s full cinematic loop
    const startProgress = progress >= 0.98 ? 0 : progress;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const p = Math.min(1, startProgress + (elapsed / duration) * (1 - startProgress));

      setProgress(p);
      const frame = Math.min(TOTAL_FRAMES - 1, Math.floor(p * (TOTAL_FRAMES - 1)));
      setCurrentFrameIndex(frame);
      renderFrame(frame);

      // Also gently sync window scroll to container
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        const totalScrollable = container.offsetHeight - window.innerHeight;
        const targetScrollY = window.scrollY + rect.top + p * totalScrollable;
        window.scrollTo({ top: targetScrollY, behavior: 'instant' });
      }

      if (p < 1) {
        playRafIdRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
      }
    };

    playRafIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (playRafIdRef.current) cancelAnimationFrame(playRafIdRef.current);
    };
  }, [isPlaying, renderFrame]);

  // Jump to specific chapter
  const scrollToChapter = (chapter: Chapter) => {
    setIsPlaying(false);
    const container = containerRef.current;
    if (!container) return;

    const totalScrollable = container.offsetHeight - window.innerHeight;
    const targetScrollY = window.scrollY + container.getBoundingClientRect().top + chapter.startProgress * totalScrollable;

    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth',
    });
  };

  // Helper to determine opacity & transform of narrative phases
  const getPhaseStyles = (start: number, end: number, current: number) => {
    // Fade in from start-0.04 to start+0.04, stay solid, fade out from end-0.04 to end+0.04
    const fadeInStart = Math.max(0, start - 0.03);
    const fadeInEnd = start + 0.03;
    const fadeOutStart = end - 0.03;
    const fadeOutEnd = Math.min(1, end + 0.04);

    let opacity = 0;
    let translateY = 20;

    if (current >= fadeInStart && current <= fadeOutEnd) {
      if (current < fadeInEnd) {
        const factor = (current - fadeInStart) / (fadeInEnd - fadeInStart || 0.01);
        opacity = Math.max(0, Math.min(1, factor));
        translateY = 20 * (1 - opacity);
      } else if (current > fadeOutStart) {
        const factor = (fadeOutEnd - current) / (fadeOutEnd - fadeOutStart || 0.01);
        opacity = Math.max(0, Math.min(1, factor));
        translateY = -20 * (1 - opacity);
      } else {
        opacity = 1;
        translateY = 0;
      }
    }

    return {
      opacity,
      transform: `translateY(${translateY}px)`,
      pointerEvents: opacity > 0.4 ? ('auto' as const) : ('none' as const),
      visibility: opacity <= 0.01 ? ('hidden' as const) : ('visible' as const),
    };
  };

  const isLoadedComplete = loadCount >= TOTAL_FRAMES;
  const loadPercentage = Math.round((loadCount / TOTAL_FRAMES) * 100);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full bg-[#1A0E0A] text-[#FDFBF7] h-[220vh] md:h-[420vh]"
    >
      {/* Sticky Fullscreen Viewport Canvas & Experience Layer */}
      <div className="sticky top-0 h-[100dvh] md:h-screen w-full overflow-hidden flex flex-col justify-between">
        
        {/* Background Canvas Stage: shorter 4:5 window on mobile so clip sides stay visible, fullscreen on desktop */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 aspect-[4/5] max-h-full w-full z-0 md:inset-0 md:top-0 md:translate-y-0 md:aspect-auto md:h-full">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
          />
          {/* Soft top/bottom fade to blend the mobile frame into the espresso background */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1A0E0A] to-transparent md:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1A0E0A] to-transparent md:hidden" />
        </div>

        {/* Cinematic Vignette & Ambient Radial Warm Lighting */}
        <div className="absolute inset-0 pointer-events-none z-10 bg-radial-[at_50%_50%] from-transparent via-[#1A0E0A]/40 to-[#1A0E0A]/85" />
        <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-b from-[#1A0E0A]/80 via-transparent to-[#1A0E0A]/90" />

        {/* Top Header Information & Chapter Bar */}
        <div className="relative z-20 pt-20 sm:pt-28 px-4 sm:px-12 max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3 backdrop-blur-xs">
            {/* Location Tag */}
            <div className="flex items-center gap-2 text-xs text-white/80 font-medium">
              <span className="flex items-center gap-1.5 text-white">
                <MapPin className="w-3.5 h-3.5 text-[#E07D5A]" />
                {siteConfig.location.shortLabel}
              </span>
              <span className="text-white/30">•</span>
              <span className="text-white/70">Specialty Coffee & Bakery</span>
            </div>

            {/* Chapters Quick Jump */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {CHAPTERS.map((ch) => {
                const isActive = progress >= ch.startProgress && progress <= ch.endProgress;
                return (
                  <button
                    key={ch.id}
                    onClick={() => scrollToChapter(ch)}
                    className={`px-3 py-1 text-xs rounded-full font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-[#BC5A36] text-white shadow-md shadow-[#BC5A36]/30 font-semibold'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Middle Scrollytelling Narrative Centerpiece */}
        <div className="relative z-20 flex-1 max-w-7xl mx-auto px-6 sm:px-12 w-full flex items-center justify-start pointer-events-none">
          
          {/* ================= PHASE 1: BEANS (0% - 22%) ================= */}
          <div
            style={getPhaseStyles(0.0, 0.22, progress)}
            className="transition-all duration-300 max-w-2xl py-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#BC5A36]/20 border border-[#BC5A36]/40 text-[#E07D5A] text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Specialty Coffee</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-4 text-balance drop-shadow-md">
              Crafted with care, <span className="italic font-normal text-[#E07D5A]">poured</span> with passion.
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl mb-7 drop-shadow-sm font-light">
              Single-origin coffees and freshly baked pastries, served daily in {siteConfig.location.area}.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pointer-events-auto">
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BC5A36] hover:bg-[#9E4524] rounded-xs transition-all duration-200 shadow-lg shadow-[#BC5A36]/25"
              >
                View Menu
              </a>

              <a
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xs backdrop-blur-md transition-colors duration-200"
              >
                <span>Find Us</span>
                <ArrowUpRight className="w-4 h-4 text-[#E07D5A]" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80 hover:text-white py-3 px-2 transition-colors"
                title="Direct WhatsApp Chat"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* ================= PHASE 2: THE GRIND (26% - 48%) ================= */}
          <div
            style={getPhaseStyles(0.26, 0.48, progress)}
            className="transition-all duration-300 max-w-xl py-4 absolute"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C88D4A]/25 border border-[#C88D4A]/40 text-[#F5C27C] text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-md">
              <span>Fresh Grind</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-4 drop-shadow-md">
              Ground fresh for <span className="italic font-normal text-[#F5C27C]">every cup</span>.
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-lg drop-shadow-sm font-light">
              Milled moments before brewing to preserve each bean's delicate aroma and sweetness.
            </p>
          </div>

          {/* ================= PHASE 3: THE BREW (52% - 75%) ================= */}
          <div
            style={getPhaseStyles(0.52, 0.75, progress)}
            className="transition-all duration-300 max-w-xl py-4 absolute"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#BC5A36]/25 border border-[#BC5A36]/40 text-[#E07D5A] text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-md">
              <span>The Brew</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-4 drop-shadow-md">
              Rich espresso, <span className="italic font-normal text-[#E07D5A]">silky milk</span>.
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-lg drop-shadow-sm font-light">
              Balanced espresso paired with velvety micro-foam for a smooth, comforting finish.
            </p>
          </div>

          {/* ================= PHASE 4: THE COMPLETED CUP (78% - 100%) ================= */}
          <div
            style={getPhaseStyles(0.78, 1.0, progress)}
            className="transition-all duration-300 max-w-2xl py-4 absolute"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C88D4A]/25 border border-[#C88D4A]/40 text-[#F5C27C] text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-md">
              <span>Ready to Enjoy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-4 drop-shadow-md">
              Your daily coffee, <span className="italic font-normal text-[#F5C27C]">perfected</span>.
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-lg mb-7 drop-shadow-sm font-light">
              Pair your favorite brew with fresh croissants and sourdough baked in-house every morning.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pointer-events-auto mb-6">
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BC5A36] hover:bg-[#9E4524] rounded-xs transition-all duration-200 shadow-lg shadow-[#BC5A36]/25"
              >
                View Menu
              </a>

              <a
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xs backdrop-blur-md transition-colors duration-200"
              >
                <span>Visit Us</span>
                <ArrowUpRight className="w-4 h-4 text-[#F5C27C]" />
              </a>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/10 text-xs text-white/70">
              <span className="text-white font-medium">4.9 ★ Rating</span>
              <span className="text-white/30">•</span>
              <span>Open Daily: 8:00 AM – 9:30 PM</span>
              <span className="text-white/30">•</span>
              <span>{siteConfig.location.area}</span>
            </div>
          </div>
        </div>

        {/* Bottom Control HUD & Progress Bar */}
        <div className="relative z-20 pb-3 sm:pb-6 px-4 sm:px-12 max-w-7xl mx-auto w-full">
          <div className="bg-[#1A0E0A]/70 backdrop-blur-md rounded-md p-2.5 sm:p-4 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
            
            {/* Play/Scrub Controls */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white transition-colors"
                title={isPlaying ? "Pause cinematic reel" : "Play cinematic reel"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#E07D5A]" /> : <Play className="w-3.5 h-3.5 text-[#E07D5A]" />}
                <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToChapter(CHAPTERS[0])}
                className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                title="Restart sequence"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <div className="text-xs text-white/70 font-mono tabular-nums">
                Frame {String(currentFrameIndex + 1).padStart(3, '0')} / {TOTAL_FRAMES}
              </div>
            </div>

            {/* Middle Scrubber Progress Bar */}
            <div className="flex-1 w-full max-w-md mx-2">
              <div className="relative w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-[#BC5A36] via-[#C88D4A] to-[#F5C27C] rounded-full transition-all duration-75"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>

            {/* Preload Status & Scroll Hint */}
            <div className="flex items-center gap-4 text-xs text-white/60">
              {!isLoadedComplete && (
                <span className="text-[11px] text-[#E07D5A] font-mono animate-pulse">
                  Preloading: {loadPercentage}%
                </span>
              )}

              <div className="hidden md:flex items-center gap-1.5 text-white/80 animate-bounce">
                <span>Scroll to brew</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#E07D5A]" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
