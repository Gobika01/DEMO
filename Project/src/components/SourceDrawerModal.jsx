import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, ArrowRight, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import sourcesData from '../data/sources.json';
import navData from '../data/navigation.json';
import SourceCard from './SourceCard';
import DemoBadge from './DemoBadge';

// "View sources" now opens this panel at the BOTTOM of the page (above the footer)
// and scrolls down to it. It is not a pop-up box any more.
export default function SourceDrawerModal({
  isOpen,
  onClose,
  sourceIds = [],
  contextTitle = '',
  host = null,
}) {
  const { t, lang } = useLanguage();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const id = setTimeout(() => {
      panelRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: host ? 'center' : 'start',
      });
    }, 80);
    return () => clearTimeout(id);
  }, [isOpen, sourceIds, contextTitle, host]);

  if (!isOpen) return null;

  const matchedSources = sourcesData.sources.filter((s) =>
    sourceIds.includes(s.sourceId)
  );

  const panel = (
    <section
      ref={panelRef}
      aria-label={t(navData.ui.sourceReferencesTitle)}
      className={`inline-sources relative z-10 w-full scroll-mt-24 text-left ${
        host
          ? 'mt-5 border border-[#E5B63A]/80 bg-black/40 p-4 sm:p-5'
          : 'border-t-2 border-[#E5B63A]/70 py-12'
      }`}
    >
      <div className={host ? '' : 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}>
        <div className="flex items-start justify-between gap-4 border-b border-[#E5B63A]/60 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#F2D98A]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(navData.ui.sourceReferencesTitle)}</span>
            </div>
            {contextTitle && (
              <h3 className="mt-1.5 font-serif-display text-2xl font-semibold text-[#F8F3E4]">
                {contextTitle}
              </h3>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(navData.ui.close)}
            className="border border-[#F2D98A]/60 p-1.5 text-[#F8F3E4] hover:bg-[#062C30]/60 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-[#E5B63A]/55 bg-[#F2D98A]/20 p-3.5 text-xs text-[#062C30]">
          <DemoBadge variant="source" />
          <span>
            {lang === 'ta'
              ? 'இணைக்கப்பட்ட ஆதாரங்கள் அனைத்தும் முன்மாதிரிப் பதிவுகளாகும்.'
              : 'These linked records are UI placeholder references for prototype traceability.'}
          </span>
        </div>

        {matchedSources.length > 0 ? (
          <div className={`mt-5 grid grid-cols-1 gap-4 ${host ? '' : 'md:grid-cols-2'}`}>
            {matchedSources.map((src) => (
              <SourceCard key={src.sourceId} source={src} />
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-[#062C30]">
            {lang === 'ta'
              ? 'இப்பகுதிக்கான ஆதாரக் குறியீடுகள் எதுவும் கிடைக்கவில்லை.'
              : 'No source records linked to this entry yet.'}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={
              matchedSources[0]
                ? `/sources?id=${matchedSources[0].sourceId}`
                : '/sources'
            }
            onClick={onClose}
            className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F8F3E4]"
          >
            <span>{t(navData.ui.openFullSources)}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F2D98A]" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#E5B63A]/60 bg-[#F8F3E4]/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#062C30] cursor-pointer"
          >
            {t(navData.ui.close)}
          </button>
        </div>
      </div>
    </section>
  );

  return host ? createPortal(panel, host) : panel;
}
