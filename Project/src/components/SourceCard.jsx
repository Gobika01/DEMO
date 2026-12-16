import { BookOpen, FileText, ExternalLink, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import DemoBadge from './DemoBadge';
import sourcesData from '../data/sources.json';

export default function SourceCard({ source, onInspect, highlighted = false }) {
  const { t, lang } = useLanguage();
  const categoryObj = sourcesData.categories.find(
    (c) => c.id === source.categoryId
  );

  return (
    <article
      id={source.sourceId}
      className={`flex flex-col justify-between border p-6 transition-all backdrop-blur-md ${
        highlighted
          ? 'border-[#702B27] bg-[#F5F0E5]/95 ring-2 ring-[#B9954B] shadow-lg'
          : 'border-[#B9954B]/60 bg-[#F5F0E5]/85 hover:border-[#702B27] hover:bg-[#F5F0E5]/95'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 border border-[#B9954B] bg-[#702B27] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#F5F0E5]">
            <FileText className="h-3 w-3 text-[#D9C5A3]" aria-hidden="true" />
            {source.sourceId}
          </span>
          {categoryObj && (
            <span className="inline-flex items-center gap-1 border border-[#B9954B]/50 bg-[#D9C5A3]/45 px-2.5 py-1 text-[11px] font-medium text-[#382820]">
              <Tag className="h-3 w-3 text-[#702B27]" aria-hidden="true" />
              {t(categoryObj.label)}
            </span>
          )}
        </div>

        <div className="mt-3">
          <DemoBadge variant="source" />
        </div>

        <h3 className="mt-3 font-serif-display text-lg font-semibold leading-snug text-[#382820]">
          {t(source.title)}
        </h3>

        <dl className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#B9954B]/40 pt-3 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#702B27]">
              {lang === 'ta' ? 'ஆசிரியர்' : 'Author'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.author)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#702B27]">
              {lang === 'ta' ? 'வெளியீட்டு ஆண்டு' : 'Year'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.year)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#702B27]">
              {lang === 'ta' ? 'வெளியீடு / இதழ்' : 'Publisher / Journal'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.publisher)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#702B27]">
              {lang === 'ta' ? 'பக்கக் குறிப்பு' : 'Page Reference'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.pageReferences)}</dd>
          </div>
        </dl>

        <p className="mt-3 text-xs leading-relaxed text-[#382820]/85">
          <span className="font-semibold text-[#702B27]">
            {lang === 'ta' ? 'தொடர்புடைய பொருள்: ' : 'Topic: '}
          </span>
          {t(source.relatedTopic)}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#B9954B]/40 pt-4">
        <span className="text-[11px] font-medium text-[#382820]/80">
          {lang === 'ta' ? 'மொழி: ' : 'Language: '}
          {t(source.language)}
        </span>
        {onInspect ? (
          <button
            type="button"
            onClick={() => onInspect(source)}
            className="inline-flex items-center gap-1.5 border border-[#B9954B] bg-[#702B27] px-3.5 py-1.5 text-xs font-semibold text-[#F5F0E5] transition-colors hover:bg-[#382820] cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
            <span>{lang === 'ta' ? 'ஆவண விவரம்' : 'Inspect Record'}</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#702B27]">
            <ExternalLink className="h-3 w-3" />
            <span>{source.sourceId}</span>
          </span>
        )}
      </div>
    </article>
  );
}
