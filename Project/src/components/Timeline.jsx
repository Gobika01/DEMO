import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import navData from '../data/navigation.json';

export default function Timeline({ entries = [], onViewSources }) {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(entries[0]?.contentId || null);

  const activeEntry =
    entries.find((e) => e.contentId === activeId) || entries[0];

  if (!entries.length) return null;

  const activeImg = getImage(activeEntry.imageKey);

  return (
    <div className="space-y-8">
      {/* Horizontal Scrollable Translucent Milestone Tabs */}
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {entries.map((entry, idx) => {
          const isActive = entry.contentId === activeEntry.contentId;
          return (
            <button
              key={entry.contentId}
              type="button"
              onClick={() => setActiveId(entry.contentId)}
              className={`min-w-[230px] flex-1 border p-4 text-left transition-all cursor-pointer backdrop-blur-md ${
                isActive
                  ? 'border-[#D9A21B] bg-[#8E1B1B]/92 text-[#FBF3DF] shadow-lg'
                  : 'border-[#D9A21B]/55 bg-[#FBF3DF]/82 text-[#382820] hover:border-[#8E1B1B] hover:bg-[#FBF3DF]/95'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-bold tracking-[0.14em] uppercase ${
                    isActive ? 'text-[#EBCB8B]' : 'text-[#8E1B1B]'
                  }`}
                >
                  {t(entry.badge)}
                </span>
                <span
                  className={`font-mono text-xs ${
                    isActive ? 'text-[#EBCB8B]' : 'text-[#382820]/70'
                  }`}
                >
                  0{idx + 1}
                </span>
              </div>
              <p
                className={`mt-1.5 text-[11px] font-semibold ${
                  isActive ? 'text-[#EBCB8B]' : 'text-[#8A5A00]'
                }`}
              >
                {t(entry.periodLabel)}
              </p>
              <h3
                className={`mt-1 font-serif-display text-base font-semibold line-clamp-2 ${
                  isActive ? 'text-[#FBF3DF]' : 'text-[#382820]'
                }`}
              >
                {t(entry.title)}
              </h3>
            </button>
          );
        })}
      </div>

      {/* Style B Split Showcase for Active Milestone */}
      <AnimatePresence mode="wait">
        {activeEntry && (
          <motion.div
            key={activeEntry.contentId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 overflow-hidden border border-[#D9A21B]/70 bg-[#FBF3DF]/88 shadow-xl backdrop-blur-md lg:grid-cols-12"
          >
            {/* Large Full-Bleed Image */}
            <div className="relative min-h-[290px] overflow-hidden lg:col-span-6">
              <img
                src={activeImg.src}
                alt={t(activeImg.alt)}
                className="h-full w-full object-cover brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/50 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 border border-[#EBCB8B]/60 bg-[#382820]/65 px-2.5 py-1 text-[10px] tracking-wider text-[#FBF3DF] backdrop-blur-xs">
                {t(navData.ui.prototypeImageNote)}
              </span>
            </div>

            {/* Translucent Editorial Content */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 border border-[#D9A21B] bg-[#8E1B1B] px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-[#FBF3DF]">
                    <Clock className="h-3 w-3 text-[#EBCB8B]" />
                    {t(activeEntry.badge)}
                  </span>
                  <span className="text-xs font-semibold text-[#8E1B1B]">
                    {t(activeEntry.periodLabel)}
                  </span>
                </div>

                <h3 className="mt-5 font-serif-display text-2xl font-semibold text-[#382820] sm:text-3xl">
                  {t(activeEntry.title)}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#382820]/90">
                  {t(activeEntry.summary)}
                </p>

                {activeEntry.details && (
                  <div className="mt-5 border-l-2 border-[#D9A21B] bg-[#EBCB8B]/35 p-4 text-sm leading-relaxed text-[#382820]">
                    {t(activeEntry.details)}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9A21B]/40 pt-5">
                <span className="font-mono text-xs text-[#382820]/75">
                  {lang === 'ta' ? 'பதிவு எண்:' : 'ID:'} {activeEntry.contentId}
                </span>
                {onViewSources && activeEntry.sourceIds?.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onViewSources(
                        activeEntry.sourceIds,
                        t(activeEntry.title)
                      )
                    }
                    className="inline-flex items-center gap-2 border border-[#D9A21B] bg-[#8E1B1B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FBF3DF] transition-colors hover:bg-[#382820] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#EBCB8B]" />
                    <span>{t(navData.ui.viewSources)}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
