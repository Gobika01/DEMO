import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import DemoBadge from './DemoBadge';
import navData from '../data/navigation.json';
import { PAGE_VIDEOS } from '../data/pageVideos';

export default function Hero({
  eyebrow,
  title,
  subtitle,
  imageKey,
  showDemoBadge = true,
  children,
  scrollTargetId,
}) {
  const { t, lang } = useLanguage();
  const img = getImage(imageKey);
  const heroRef = useRef(null);
  const videoBg = Boolean(PAGE_VIDEOS[useLocation().pathname]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <section
      ref={heroRef}
      className={`relative flex min-h-[72svh] items-end overflow-hidden border-b border-[#E5B63A]/60 pt-24 sm:min-h-[78svh] ${
        videoBg ? '' : 'bg-[#062C30]'
      }`}
    >
      {videoBg ? (
        /* This page has a background video: only a soft shade, no photo */
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
      ) : (
        <motion.div style={{ y }} className="absolute inset-0">
          <img
            src={img.src}
            alt={t(img.alt)}
            className="h-full w-full object-cover scale-105 brightness-105"
          />
          <div className="absolute inset-0 bg-[#062C30]/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062C30]/70 via-[#062C30]/20 to-transparent" />
        </motion.div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 sm:pb-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl border-l-2 border-[#E5B63A] pl-6 sm:pl-8"
        >
          {eyebrow && (
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E5B63A]" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F2D98A] drop-shadow-sm">
                {eyebrow}
              </p>
            </div>
          )}

          <h1 className="max-w-[18ch] font-serif-display text-4xl font-bold leading-tight tracking-tight text-[#F8F3E4] drop-shadow-md sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F8F3E4]/95 drop-shadow-sm sm:text-lg">
              {subtitle}
            </p>
          )}

          {children}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {showDemoBadge && <DemoBadge />}
            <span className="border border-[#F2D98A]/50 bg-[#062C30]/50 px-2.5 py-1 text-[10px] tracking-wider uppercase text-[#F8F3E4] backdrop-blur-xs">
              {t(navData.ui.prototypeImageNote)}
            </span>
          </div>
        </motion.div>

        {scrollTargetId && (
          <a
            href={`#${scrollTargetId}`}
            aria-label={
              lang === 'ta' ? 'உள்ளடக்கத்திற்குச் செல்க' : 'Scroll to content'
            }
            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#F8F3E4] drop-shadow hover:text-[#F2D98A]"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        )}
      </div>
    </section>
  );
}
