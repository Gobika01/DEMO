import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import sourcesData from '../data/sources.json';
import navData from '../data/navigation.json';
import SourceCard from './SourceCard';
import DemoBadge from './DemoBadge';

export default function SourceDrawerModal({
  isOpen,
  onClose,
  sourceIds = [],
  contextTitle = '',
}) {
  const { t, lang } = useLanguage();
  const manuscriptBg = getImage('palmManuscript');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const matchedSources = sourcesData.sources.filter((s) =>
    sourceIds.includes(s.sourceId)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t(navData.ui.sourceReferencesTitle)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#382820]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden border border-[#D9A21B] bg-[#382820] text-[#382820] shadow-2xl"
          >
            {/* Subtle manuscript texture behind translucent modal body */}
            <div className="pointer-events-none absolute inset-0">
              <img
                src={manuscriptBg.src}
                alt={t(manuscriptBg.alt)}
                className="h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-[#FBF3DF]/78" />
            </div>

            {/* Modal Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#D9A21B]/60 bg-[#8E1B1B]/95 px-6 py-5 text-[#FBF3DF] backdrop-blur-sm">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#EBCB8B]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(navData.ui.sourceReferencesTitle)}</span>
                </div>
                {contextTitle && (
                  <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[#FBF3DF]">
                    {contextTitle}
                  </h3>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t(navData.ui.close)}
                className="border border-[#EBCB8B]/60 p-1.5 text-[#FBF3DF] hover:bg-[#382820] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="relative z-10 overflow-y-auto p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border border-[#D9A21B]/55 bg-[#EBCB8B]/55 p-3.5 text-xs text-[#382820] backdrop-blur-xs">
                <DemoBadge variant="source" />
                <span>
                  {lang === 'ta'
                    ? 'இணைக்கப்பட்ட ஆதாரங்கள் அனைத்தும் முன்மாதிரிப் பதிவுகளாகும்.'
                    : 'These linked records are UI placeholder references for prototype traceability.'}
                </span>
              </div>

              {matchedSources.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {matchedSources.map((src) => (
                    <SourceCard key={src.sourceId} source={src} />
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-[#382820]">
                  {lang === 'ta'
                    ? 'இப்பகுதிக்கான ஆதாரக் குறியீடுகள் எதுவும் கிடைக்கவில்லை.'
                    : 'No source records linked to this entry yet.'}
                </p>
              )}
            </div>

            {/* Modal Footer */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9A21B]/55 bg-[#EBCB8B]/75 px-6 py-4 backdrop-blur-sm">
              <Link
                to={
                  matchedSources[0]
                    ? `/sources?id=${matchedSources[0].sourceId}`
                    : '/sources'
                }
                onClick={onClose}
                className="inline-flex items-center gap-2 border border-[#D9A21B] bg-[#8E1B1B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FBF3DF] hover:bg-[#382820]"
              >
                <span>{t(navData.ui.openFullSources)}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#EBCB8B]" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#D9A21B]/60 bg-[#FBF3DF]/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#382820] hover:border-[#8E1B1B] cursor-pointer"
              >
                {t(navData.ui.close)}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
