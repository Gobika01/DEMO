import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import historyData from '../data/history.json';
import storiesData from '../data/stories.json';
import sourcesData from '../data/sources.json';
import navData from '../data/navigation.json';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Timeline from '../components/Timeline';
import DemoBadge from '../components/DemoBadge';

function EditorialChapter({
  block,
  onViewSources,
  reverse = false,
  backdropKey = 'stoneCorridor',
}) {
  const { t, lang } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const img = getImage(block.imageKey);
  const bgImg = getImage(backdropKey);

  const linkedSources = sourcesData.sources.filter((s) =>
    block.sourceIds?.includes(s.sourceId)
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden border-y border-[#E5B63A]/50 py-14 sm:py-20"
    >
      {/* Full-width subtle background photograph */}
      <div className="absolute inset-0 bg-[#062C30]/28" />

      {/* Style B Split Composition over Backdrop */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 overflow-hidden border border-[#E5B63A]/65 bg-[#F8F3E4]/86 shadow-xl backdrop-blur-md lg:grid-cols-12">
        <div
          className={`relative min-h-[340px] lg:min-h-[460px] overflow-hidden lg:col-span-6 ${
            reverse ? 'lg:order-2' : ''
          }`}
        >
          <img
            src={img.src}
            alt={t(img.alt)}
            className="h-full w-full object-cover brightness-105 transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062C30]/50 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 border border-[#F2D98A]/60 bg-[#062C30]/65 px-2.5 py-1 text-[10px] tracking-wider uppercase text-[#F8F3E4] backdrop-blur-xs">
            {t(navData.ui.prototypeImageNote)}
          </span>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12">
          <div className="flex flex-wrap items-center gap-2.5">
            <DemoBadge />
            {block.historicalPeriod && (
              <span className="border border-[#E5B63A]/60 bg-[#F2D98A]/45 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase text-[#0F6B73]">
                {t(block.historicalPeriod)}
              </span>
            )}
          </div>

          <h3 className="mt-5 font-serif-display text-2xl font-bold text-[#062C30] sm:text-4xl">
            {t(block.heading)}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-[#062C30]/90">
            {t(block.content)}
          </p>

          {block.expandedContent && expanded && (
            <div className="mt-4 border-l-2 border-[#E5B63A] bg-[#F2D98A]/35 p-4 text-sm leading-relaxed text-[#062C30]">
              {t(block.expandedContent)}
            </div>
          )}

          {linkedSources.length > 0 && (
            <div className="mt-6 border-t border-[#E5B63A]/40 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F6B73]">
                {lang === 'ta'
                  ? 'இணைக்கப்பட்ட ஆதார விவரங்கள் (மாதிரி):'
                  : 'Supporting Documentary Records (Sample):'}
              </p>
              <div className="mt-2.5 space-y-2">
                {linkedSources.map((src) => (
                  <div
                    key={src.sourceId}
                    className="flex flex-wrap items-center justify-between gap-2 border border-[#E5B63A]/40 bg-[#F2D98A]/30 px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-[#0F6B73] mr-2">
                        {src.sourceId}
                      </span>
                      <span className="font-medium text-[#062C30]">
                        {t(src.title)}
                      </span>
                      <span className="block text-[11px] text-[#062C30]/80">
                        {t(src.author)} • {t(src.publisher)} •{' '}
                        {t(src.pageReferences)}
                      </span>
                    </div>
                    <Link
                      to={`/sources?id=${src.sourceId}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F6B73] hover:underline"
                    >
                      <span>{lang === 'ta' ? 'ஆவணம்' : 'Record'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            {block.expandedContent && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F6B73] hover:text-[#062C30] cursor-pointer"
              >
                <span>
                  {expanded ? t(navData.ui.readLess) : t(navData.ui.readMore)}
                </span>
                {expanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                onViewSources(block.sourceIds || [], t(block.heading))
              }
              className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F8F3E4] hover:bg-[#062C30] cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#F2D98A]" />
              <span>{t(navData.ui.viewSources)}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function History() {
  const { t, lang } = useLanguage();
  const { openSources } = useOutletContext();

  const relatedStories = storiesData.stories.filter((s) =>
    historyData.relatedStoryIds.includes(s.contentId)
  );

  const allHistorySourceIds = Array.from(
    new Set([
      ...(historyData.introduction.sourceIds || []),
      ...historyData.timeline.flatMap((tItem) => tItem.sourceIds || []),
      ...historyData.sections.flatMap((sec) => sec.sourceIds || []),
    ])
  );

  const referencedSources = sourcesData.sources.filter((s) =>
    allHistorySourceIds.includes(s.sourceId)
  );

  const interludeImg = getImage('gopuramTwilight');
  const inscriptionBgImg = getImage('inscriptionStone');
  const manuscriptBgImg = getImage('palmManuscript');
  const libraryBgImg = getImage('archivalLibrary');
  const chapterBackdrops = ['mandapamPillars', 'templeTank', 'pillarDetail'];

  return (
    <div className="text-[#062C30]">
      {/* STYLE A: Full-Width Historical Hero */}
      <Hero
        eyebrow={t(historyData.hero.eyebrow)}
        title={t(historyData.hero.title)}
        subtitle={t(historyData.hero.subtitle)}
        imageKey="hillSteps"
        scrollTargetId="history-intro"
      />

      {/* STYLE B: Immersive Introduction */}
      <section id="history-intro">
        <EditorialChapter
          block={historyData.introduction}
          onViewSources={openSources}
          backdropKey="stoneCorridor"
        />
      </section>

      {/* STYLE C: Chronological Timeline over Visible Stone Inscriptions */}
      <section className="relative overflow-hidden border-b border-[#E5B63A]/50 py-24">
        <div className="absolute inset-0 bg-[#062C30]/32" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow={
              lang === 'ta'
                ? 'காலவரிசை ஆய்வு'
                : 'Interactive Chronological Timeline'
            }
            title={
              lang === 'ta'
                ? 'வரலாற்றுக் கட்டங்கள் (மாதிரிப் பதிவுகள்)'
                : 'Historical Milestones (Demo Entries)'
            }
            subtitle={
              lang === 'ta'
                ? 'விளக்கங்களையும் இணைக்கப்பட்ட ஆதாரங்களையும் காண ஒவ்வொரு காலவரிசைப் பதிவையும் தேர்ந்தெடுக்கவும்.'
                : 'Select any timeline milestone below to inspect documentary details and sample source links.'
            }
            className="mb-10"
          />
          <Timeline
            entries={historyData.timeline}
            onViewSources={openSources}
          />
        </div>
      </section>

      {/* STYLE A: Full-Width Panoramic Gopuram Interlude */}
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden border-b border-[#E5B63A]/50">
        <img
          src={interludeImg.src}
          alt={t(interludeImg.alt)}
          className="absolute inset-0 h-full w-full object-cover brightness-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#062C30]/28" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2D98A] drop-shadow-xs">
            {lang === 'ta'
              ? 'ஆவணப் பார்வை • மாதிரிப் பகுதி'
              : 'Documentary Interlude • Prototype'}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl italic font-semibold text-[#F8F3E4] drop-shadow-md sm:text-4xl">
            {lang === 'ta'
              ? '“கல்வெட்டுகளும் கட்டிடக் கற்களும் பேசும் திருக்கோயில் வரலாறு”'
              : '“Where chiseled stone and living memory converge in documented inquiry.”'}
          </h2>
        </div>
      </section>

      {/* STYLE B: Alternating Documentary Chapters */}
      <section>
        {historyData.sections.map((section, idx) => (
          <EditorialChapter
            key={section.contentId}
            block={section}
            onViewSources={openSources}
            reverse={idx % 2 === 1}
            backdropKey={chapterBackdrops[idx % chapterBackdrops.length]}
          />
        ))}
      </section>

      {/* STYLE A: Full-Width Inscription Photography Banner */}
      <section className="relative overflow-hidden border-b border-[#E5B63A]/50 py-24">
        <div className="absolute inset-0">
          <img
            src={inscriptionBgImg.src}
            alt={t(inscriptionBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062C30]/75 via-[#062C30]/35 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl border-l-2 border-[#E5B63A] pl-6 sm:pl-8">
            <DemoBadge className="mb-4" />
            <SectionTitle
              light
              eyebrow={
                lang === 'ta'
                  ? 'கல்வெட்டு ஆவணவியல்'
                  : 'Epigraphic Evidence Standard'
              }
              title={
                lang === 'ta'
                  ? 'சரிபார்க்கப்பட்ட சான்றுகளுக்கே முதலிடம்'
                  : 'Verified Epigraphy Before Conjecture'
              }
              subtitle={
                lang === 'ta'
                  ? 'மாதிரி உள்ளடக்கம்: அசல் கல்வெட்டுப் படிகள் மற்றும் தொல்லியல் ஆய்வு அறிக்கைகள் இணைக்கப்படும் வரை எந்தவொரு தேதியும் கற்பனையாகக் குறிப்பிடப்படாது.'
                  : 'DEMO CONTENT: Dates, royal dynasties, and patronage claims remain marked as placeholders until authenticated epigraphic transcriptions are integrated.'
              }
            />
            <button
              type="button"
              onClick={() =>
                openSources(
                  ['SRC-DEMO-002', 'SRC-DEMO-005'],
                  lang === 'ta'
                    ? 'கல்வெட்டு ஆவணக் காப்பகம்'
                    : 'Epigraphic Archive'
                )
              }
              className="mt-7 inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F8F3E4] hover:bg-[#062C30] cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-[#F2D98A]" />
              <span>{t(navData.ui.viewSources)}</span>
            </button>
          </div>
        </div>
      </section>

      {/* STYLE C: Related Chapters over Manuscript Backdrop */}
      <section className="relative overflow-hidden border-b border-[#E5B63A]/50 py-20">
        <div className="absolute inset-0 bg-[#062C30]/35" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow={lang === 'ta' ? 'தொடர்புடைய கதைகள்' : 'Related Chapters'}
            title={
              lang === 'ta'
                ? 'தொடர்புடைய கதைகள் & மரபுகள்'
                : 'Continue to Related Narratives'
            }
            className="mb-10"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedStories.map((story) => {
              const sImg = getImage(story.imageKey);
              return (
                <Link
                  key={story.contentId}
                  to={`/stories?story=${story.contentId}`}
                  className="group relative flex min-h-[280px] flex-col justify-end overflow-hidden border border-[#E5B63A]/65 p-7 shadow-lg"
                >
                  <img
                    src={sImg.src}
                    alt={t(sImg.alt)}
                    className="absolute inset-0 h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062C30]/82 via-[#062C30]/25 to-transparent" />
                  <div className="relative z-10">
                    <span className="inline-block border border-[#F2D98A] bg-[#0F6B73] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F8F3E4]">
                      {t(story.classificationLabel)}
                    </span>
                    <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#F8F3E4]">
                      {t(story.title)}
                    </h3>
                    <p className="mt-2 text-sm text-[#F8F3E4]/95">
                      {t(story.excerpt)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F2D98A]">
                      <span>{t(navData.ui.readMore)}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* STYLE C: Source Reference Ledger over Archival Library Desk */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-[#062C30]/32" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              light
              eyebrow={lang === 'ta' ? 'ஆதாரப் பட்டியல்' : 'Page Source Ledger'}
              title={
                lang === 'ta'
                  ? 'இப்பக்கத்தில் மேற்கோள் காட்டப்பட்ட மாதிரி ஆதாரங்கள்'
                  : 'Sample References Cited in History'
              }
            />
            <Link
              to="/sources"
              className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F8F3E4] hover:bg-[#062C30]"
            >
              <span>{t(navData.ui.openFullSources)}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#F2D98A]" />
            </Link>
          </div>

          <div className="divide-y divide-[#E5B63A]/40 border border-[#E5B63A]/65 bg-[#F8F3E4]/86 shadow-xl backdrop-blur-md">
            {referencedSources.map((src) => (
              <div
                key={src.sourceId}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 bg-[#0F6B73] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F8F3E4]">
                      <FileText className="h-3 w-3 text-[#F2D98A]" />
                      {src.sourceId}
                    </span>
                    <span className="text-sm font-semibold text-[#062C30]">
                      {t(src.title)}
                    </span>
                  </div>
                  <p className="text-xs text-[#062C30]/80">
                    {t(src.author)} • {t(src.publisher)} • {t(src.pageReferences)}
                  </p>
                </div>
                <Link
                  to={`/sources?id=${src.sourceId}`}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[#0F6B73]/50 bg-[#F2D98A]/40 px-3.5 py-1.5 text-xs font-semibold text-[#0F6B73] hover:bg-[#0F6B73] hover:text-[#F8F3E4]"
                >
                  <span>
                    {lang === 'ta' ? 'ஆவணத்தைப் பார்' : 'Inspect Source'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
