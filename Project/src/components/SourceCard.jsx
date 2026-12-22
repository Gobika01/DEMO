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
          ? 'border-[#8E1B1B] bg-[#FBF3DF]/95 ring-2 ring-[#D9A21B] shadow-lg'
          : 'border-[#D9A21B]/60 bg-[#FBF3DF]/85 hover:border-[#8E1B1B] hover:bg-[#FBF3DF]/95'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 border border-[#D9A21B] bg-[#8E1B1B] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#FBF3DF]">
            <FileText className="h-3 w-3 text-[#EBCB8B]" aria-hidden="true" />
            {source.sourceId}
          </span>
          {categoryObj && (
            <span className="inline-flex items-center gap-1 border border-[#D9A21B]/50 bg-[#EBCB8B]/45 px-2.5 py-1 text-[11px] font-medium text-[#382820]">
              <Tag className="h-3 w-3 text-[#8E1B1B]" aria-hidden="true" />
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

        <dl className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#D9A21B]/40 pt-3 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#8E1B1B]">
              {lang === 'ta' ? 'ஆசிரியர்' : 'Author'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.author)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#8E1B1B]">
              {lang === 'ta' ? 'வெளியீட்டு ஆண்டு' : 'Year'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.year)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#8E1B1B]">
              {lang === 'ta' ? 'வெளியீடு / இதழ்' : 'Publisher / Journal'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.publisher)}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#8E1B1B]">
              {lang === 'ta' ? 'பக்கக் குறிப்பு' : 'Page Reference'}
            </dt>
            <dd className="mt-0.5 text-[#382820]">{t(source.pageReferences)}</dd>
          </div>
        </dl>

        <p className="mt-3 text-xs leading-relaxed text-[#382820]/85">
          <span className="font-semibold text-[#8E1B1B]">
            {lang === 'ta' ? 'தொடர்புடைய பொருள்: ' : 'Topic: '}
          </span>
          {t(source.relatedTopic)}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9A21B]/40 pt-4">
        <span className="text-[11px] font-medium text-[#382820]/80">
          {lang === 'ta' ? 'மொழி: ' : 'Language: '}
          {t(source.language)}
        </span>
        {onInspect ? (
          <button
            type="button"
            onClick={() => onInspect(source)}
            className="inline-flex items-center gap-1.5 border border-[#D9A21B] bg-[#8E1B1B] px-3.5 py-1.5 text-xs font-semibold text-[#FBF3DF] transition-colors hover:bg-[#382820] cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#EBCB8B]" />
            <span>{lang === 'ta' ? 'ஆவண விவரம்' : 'Inspect Record'}</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#8E1B1B]">
            <ExternalLink className="h-3 w-3" />
            <span>{source.sourceId}</span>
          </span>
        )}
      </div>
    </article>
  );
}
