import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import DemoBadge from './DemoBadge';
import navData from '../data/navigation.json';

export default function ContentCard({
  imageKey,
  badgeText,
  title,
  shortDescription,
  fullDescription,
  sourceIds = [],
  onViewSources,
  onCardAction,
  actionLabel,
}) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const img = getImage(imageKey);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col overflow-hidden border border-[#E2BE73] bg-[#FFFDF7] text-[#30241D] transition-all hover:border-[#D9A21B] hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={img.src}
          alt={t(img.alt)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#30241D]/60 via-transparent to-transparent" />
        <span className="absolute bottom-2.5 left-3 text-[10px] tracking-wider uppercase text-[#FFFDF7]">
          {t(navData.ui.prototypeImageNote)}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <DemoBadge />
            {badgeText && (
              <span className="border border-[#E2BE73] bg-[#E9DDC8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8E1B1B]">
                {badgeText}
              </span>
            )}
          </div>

          <h3 className="mt-3 font-serif-display text-xl font-semibold text-[#30241D]">
            {title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#51473D]">
            {shortDescription}
          </p>

          {fullDescription && expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3 border-l-2 border-[#D9A21B] bg-[#FBF3DF] p-3.5 text-sm leading-relaxed text-[#30241D]"
            >
              {fullDescription}
            </motion.div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2BE73]/60 pt-4">
          {fullDescription && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8E1B1B] hover:text-[#30241D] cursor-pointer"
            >
              <span>
                {expanded ? t(navData.ui.readLess) : t(navData.ui.readMore)}
              </span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          {onCardAction && (
            <button
              type="button"
              onClick={onCardAction}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8E1B1B] hover:text-[#30241D] cursor-pointer"
            >
              <span>{actionLabel || t(navData.ui.readMore)}</span>
            </button>
          )}

          {sourceIds.length > 0 && onViewSources && (
            <button
              type="button"
              onClick={() => onViewSources(sourceIds, title)}
              className="inline-flex items-center gap-1.5 border border-[#D9A21B] bg-[#8E1B1B] px-3 py-1.5 text-[11px] font-semibold text-[#FFFDF7] transition-colors hover:bg-[#30241D] cursor-pointer"
            >
              <BookOpen className="h-3 w-3 text-[#E9DDC8]" />
              <span>{t(navData.ui.viewSources)}</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
