import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import navData from '../data/navigation.json';
import DemoBadge from './DemoBadge';

export default function ImageGallery({ items = [], onViewSources }) {
  const { t, lang } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] : null;

  const goPrev = () => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + items.length) % items.length
    );
  };

  const goNext = () => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % items.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const img = getImage(item.imageKey);
          return (
            <motion.button
              key={item.id || item.contentId || idx}
              type="button"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden border border-[#B9954B]/50 bg-[#382820] text-left focus:outline-none focus:ring-2 focus:ring-[#B9954B] cursor-pointer"
            >
              <img
                src={img.src}
                alt={t(img.alt)}
                className="h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* 25-35% warm brown bottom scrim so 70% of image shines */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/75 via-[#382820]/15 to-transparent" />

              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#F5F0E5]/70 bg-[#382820]/55 text-[#F5F0E5] opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>

              <div className="absolute right-0 bottom-0 left-0 p-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9C5A3]">
                  {t(navData.ui.prototypeImageNote)}
                </span>
                <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[#F5F0E5] drop-shadow-xs">
                  {t(item.title)}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#F5F0E5]/90">
                  {t(item.caption || item.shortDescription)}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Warm Museum Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedItem.title)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 bg-[#382820]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="relative z-10 grid max-h-[90vh] w-full max-w-6xl grid-cols-1 overflow-hidden border border-[#B9954B] bg-[#F5F0E5] text-[#382820] shadow-2xl lg:grid-cols-12"
            >
              {/* Image pane */}
              <div className="relative flex items-center justify-center bg-[#382820] lg:col-span-8">
                <img
                  src={getImage(selectedItem.imageKey).src}
                  alt={t(getImage(selectedItem.imageKey).alt)}
                  className="max-h-[55vh] w-full object-contain lg:max-h-[88vh]"
                />
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={
                        lang === 'ta' ? 'முந்தைய படம்' : 'Previous image'
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 border border-[#B9954B] bg-[#F5F0E5]/90 p-2.5 text-[#382820] hover:bg-[#702B27] hover:text-[#F5F0E5] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={
                        lang === 'ta' ? 'அடுத்த படம்' : 'Next image'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 border border-[#B9954B] bg-[#F5F0E5]/90 p-2.5 text-[#382820] hover:bg-[#702B27] hover:text-[#F5F0E5] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Detail pane */}
              <div className="flex flex-col justify-between overflow-y-auto border-t border-[#B9954B]/50 bg-[#F5F0E5] p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <DemoBadge />
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label={t(navData.ui.close)}
                      className="border border-[#B9954B]/60 p-1.5 text-[#382820] hover:bg-[#702B27] hover:text-[#F5F0E5] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#702B27]">
                    {t(navData.ui.prototypeImageNote)}
                  </p>

                  <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[#382820]">
                    {t(selectedItem.title)}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#382820]/90">
                    {t(
                      selectedItem.description ||
                        selectedItem.caption ||
                        selectedItem.shortDescription
                    )}
                  </p>

                  {selectedItem.historicalInfo && (
                    <div className="mt-5 border-l-2 border-[#B9954B] bg-[#D9C5A3]/40 p-3.5 text-xs leading-relaxed text-[#382820]">
                      {t(selectedItem.historicalInfo)}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#B9954B]/40 pt-4">
                  <span className="font-mono text-xs text-[#382820]/75">
                    {selectedIndex + 1} / {items.length}
                  </span>
                  {onViewSources &&
                    (selectedItem.sourceIds ||
                      (selectedItem.sourceId ? [selectedItem.sourceId] : []))
                      .length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const ids =
                            selectedItem.sourceIds || [selectedItem.sourceId];
                          setSelectedIndex(null);
                          onViewSources(ids, t(selectedItem.title));
                        }}
                        className="inline-flex items-center gap-1.5 border border-[#B9954B] bg-[#702B27] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                        <span>{t(navData.ui.viewSources)}</span>
                      </button>
                    )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
