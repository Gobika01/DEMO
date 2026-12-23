import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Clock,
  Quote,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import homeData from '../data/home.json';
import historyData from '../data/history.json';
import storiesData from '../data/stories.json';
import architectureData from '../data/architecture.json';
import navData from '../data/navigation.json';
import SectionTitle from '../components/SectionTitle';
import Timeline from '../components/Timeline';
import ImageGallery from '../components/ImageGallery';

export default function Home() {
  const { t, lang } = useLanguage();
  const { openSources } = useOutletContext();

  const lampsImg = getImage('sanctumLamps');

  const featuredStories = storiesData.stories.filter((s) =>
    homeData.featuredStories.storyIds.includes(s.contentId)
  );
  const leadStory = featuredStories[0];
  const sideStories = featuredStories.slice(1, 3);

  const discoverPanels = homeData.exploreCards.items.slice(0, 4);

  return (
    <div className="relative isolate text-[#062C30]">

      {/* STYLE A: FULL-VIEWPORT GOLDEN HERITAGE HERO */}
      <section
        className="relative z-10 flex min-h-screen items-center overflow-hidden pt-20"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#062C30]/62 via-[#062C30]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#062C30]/50 via-transparent to-transparent" />

        

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div
            className="max-w-3xl border-l-2 border-[#E5B63A] pl-6 sm:pl-10"
          >
            <div className="inline-flex items-center gap-3 border border-[#F2D98A]/70 bg-[#0F6B73]/85 px-4 py-1.5 backdrop-blur-xs">
              <span className="h-2 w-2 rotate-45 bg-[#F2D98A]" />
              <span className="text-xs font-bold tracking-[0.26em] uppercase text-[#F8F3E4]">
                {t(homeData.hero.eyebrow)}
              </span>
            </div>

            {lang === 'en' && (
              <p className="mt-6 font-tamil-serif text-xl font-medium text-[#F2D98A] drop-shadow-sm sm:text-2xl">
                {homeData.hero.titleTa}
              </p>
            )}

            <h1 className="mt-3 font-serif-display text-4xl font-bold tracking-tight text-[#F8F3E4] drop-shadow-md sm:text-5xl lg:text-6xl">
              {lang === 'ta' ? homeData.hero.titleTa : homeData.hero.titleEn}
            </h1>

            <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#F2D98A] drop-shadow-xs sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#F2D98A]" />
              <span>{t(homeData.hero.location)}</span>
            </p>

            <div className="my-6 flex items-center gap-4">
              <span className="h-[1px] w-16 bg-[#E5B63A]" />
              <span className="h-2 w-2 rotate-45 border border-[#E5B63A] bg-[#0F6B73]" />
              <span className="h-[1px] w-28 bg-[#F2D98A]/60" />
            </div>

            <p className="max-w-2xl font-serif-display text-xl italic leading-relaxed text-[#F8F3E4] drop-shadow-sm sm:text-2xl">
              “{t(homeData.hero.tagline)}”
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/history"
                className="inline-flex items-center gap-3 border border-[#E5B63A] bg-[#0F6B73] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F8F3E4] transition-all hover:bg-[#062C30]"
              >
                <span>{t(homeData.hero.ctaPrimary)}</span>
                <ArrowRight className="h-4 w-4 text-[#F2D98A]" />
              </Link>
              <a
                href="#heritage-intro"
                className="inline-flex items-center gap-3 border border-[#F2D98A] bg-[#F8F3E4]/88 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#062C30] backdrop-blur-xs transition-all hover:bg-[#F8F3E4] hover:text-[#0F6B73]"
              >
                <Compass className="h-4 w-4 text-[#0F6B73]" />
                <span>{t(homeData.hero.ctaSecondary)}</span>
              </a>
            </div>
          </div>
        </div>

        <a
          href="#heritage-intro"
          aria-label={lang === 'ta' ? 'கீழே செல்க' : 'Scroll down'}
          className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F8F3E4] drop-shadow hover:text-[#F2D98A]"
        >
          <span>{lang === 'ta' ? 'கீழே செல்க' : 'Scroll'}</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* STYLE B: HERITAGE INTRODUCTION — Translucent Editorial Panel over Full-Width Stone Corridor */}
      <section
        id="heritage-intro"
        className="relative z-10 overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/18 py-24 sm:py-32"
      >
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div
            className="border border-[#E5B63A]/70 bg-[#F8F3E4]/84 p-7 shadow-xl backdrop-blur-md sm:p-10 lg:col-span-7"
          >
            <SectionTitle
              eyebrow={t(homeData.intro.eyebrow)}
              title={t(homeData.intro.title)}
            />
            <p className="mt-4 text-lg leading-relaxed text-[#062C30]">
              {t(homeData.intro.lead)}
            </p>
            <p className="mt-4 border-l-2 border-[#E5B63A] bg-[#F2D98A]/35 p-4 text-base leading-relaxed text-[#062C30]/90">
              {t(homeData.intro.body)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  openSources(
                    homeData.intro.sourceIds,
                    t(homeData.intro.title)
                  )
                }
                className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F8F3E4] hover:bg-[#062C30] cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-[#F2D98A]" />
                <span>{t(navData.ui.viewSources)}</span>
              </button>
              <Link
                to="/temple-city"
                className="inline-flex items-center gap-2 border border-[#0F6B73]/50 bg-[#F8F3E4]/90 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F6B73] hover:bg-[#0F6B73] hover:text-[#F8F3E4]"
              >
                <span>
                  {lang === 'ta'
                    ? 'திருச்செங்கோடு நகரை அறிக'
                    : 'Discover the Temple City'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden border border-[#E5B63A] bg-[#F8F3E4]/85 p-2.5 shadow-xl backdrop-blur-sm">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={lampsImg.src}
                  alt={t(lampsImg.alt)}
                  className="h-full w-full object-cover brightness-105 transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STYLE A/C: DISCOVER THE TEMPLE — Large Photographic Panels over Full-Width Hill Steps */}
      <section className="relative z-10 overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/32 py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow={t(homeData.exploreCards.eyebrow)}
            title={t(homeData.exploreCards.title)}
            subtitle={t(homeData.exploreCards.subtitle)}
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {discoverPanels.map((panel, idx) => {
              const pImg = getImage(panel.imageKey);
              const spanCls =
                idx === 0
                  ? 'lg:col-span-7 min-h-[380px] sm:min-h-[440px]'
                  : idx === 1
                  ? 'lg:col-span-5 min-h-[380px] sm:min-h-[440px]'
                  : idx === 2
                  ? 'lg:col-span-5 min-h-[340px] sm:min-h-[400px]'
                  : 'lg:col-span-7 min-h-[340px] sm:min-h-[400px]';

              return (
                <Link
                  key={panel.id}
                  to={panel.path}
                  className={`group relative flex flex-col justify-end overflow-hidden border border-[#E5B63A]/70 shadow-lg ${spanCls}`}
                >
                  <img
                    src={pImg.src}
                    alt={t(pImg.alt)}
                    className="absolute inset-0 h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062C30]/82 via-[#062C30]/25 to-transparent" />

                  <div className="relative z-10 p-6 sm:p-9">
                    <div className="flex items-center justify-between gap-3">
                      <span className="border border-[#F2D98A] bg-[#0F6B73] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#F8F3E4]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif-display text-2xl font-bold text-[#F8F3E4] sm:text-3xl">
                      {t(panel.title)}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F8F3E4]/95">
                      {t(panel.description)}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F2D98A]">
                      <span>{t(navData.ui.explore)}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* STYLE C: HISTORICAL JOURNEY — Translucent Timeline over Visible Stone Inscriptions */}
      <section className="relative z-10 overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/38 py-24 sm:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              light
              eyebrow={t(homeData.timelinePreview.eyebrow)}
              title={t(homeData.timelinePreview.title)}
              subtitle={t(homeData.timelinePreview.subtitle)}
            />
            <Link
              to="/history"
              className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F8F3E4] hover:bg-[#062C30]"
            >
              <Clock className="h-3.5 w-3.5 text-[#F2D98A]" />
              <span>
                {lang === 'ta' ? 'முழு வரலாற்றைக் காண்க' : 'Full History Journey'}
              </span>
            </Link>
          </div>

          <Timeline
            entries={historyData.timeline}
            onViewSources={openSources}
          />
        </div>
      </section>

      {/* STYLE C: STORIES — Magazine Editorial Spread over Visible Palm-Leaf Manuscripts */}
      <section className="relative z-10 overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/28 py-24 sm:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              light
              eyebrow={t(homeData.featuredStories.eyebrow)}
              title={t(homeData.featuredStories.title)}
              subtitle={t(homeData.featuredStories.subtitle)}
            />
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#F8F3E4]/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F6B73] hover:bg-[#0F6B73] hover:text-[#F8F3E4]"
            >
              <span>
                {lang === 'ta' ? 'அனைத்து கதைகளும்' : 'All Stories & Legends'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {leadStory && (
              <article className="group relative flex min-h-[480px] flex-col justify-end overflow-hidden border border-[#E5B63A]/70 shadow-xl lg:col-span-7">
                <img
                  src={getImage(leadStory.imageKey).src}
                  alt={t(getImage(leadStory.imageKey).alt)}
                  className="absolute inset-0 h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062C30]/85 via-[#062C30]/30 to-transparent" />
                <div className="relative z-10 p-6 sm:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#0F6B73] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F8F3E4]">
                      {t(leadStory.classificationLabel)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif-display text-3xl font-bold text-[#F8F3E4] sm:text-4xl">
                    {t(leadStory.title)}
                  </h3>
                  <blockquote className="mt-4 flex items-start gap-2.5 border-l-2 border-[#E5B63A] pl-4 text-sm italic text-[#F8F3E4]/95">
                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#F2D98A]" />
                    <span>{t(leadStory.pullQuote)}</span>
                  </blockquote>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-[#F2D98A]">
                      {t(leadStory.readingTime)}
                    </span>
                    <Link
                      to={`/stories?story=${leadStory.contentId}`}
                      className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#0F6B73] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F8F3E4] hover:bg-[#062C30]"
                    >
                      <span>{t(navData.ui.readMore)}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#F2D98A]" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            <div className="flex flex-col gap-6 lg:col-span-5">
              {sideStories.map((story) => {
                const sImg = getImage(story.imageKey);
                return (
                  <article
                    key={story.contentId}
                    className="group relative flex flex-1 flex-col justify-between overflow-hidden border border-[#E5B63A]/65 bg-[#F8F3E4]/86 shadow-lg backdrop-blur-md sm:flex-row"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-auto sm:w-44 shrink-0 overflow-hidden">
                      <img
                        src={sImg.src}
                        alt={t(sImg.alt)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F6B73]">
                          {t(story.classificationLabel)}
                        </span>
                        <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[#062C30]">
                          {t(story.title)}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#062C30]/85">
                          {t(story.excerpt)}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#E5B63A]/40 pt-3">
                        <span className="text-[11px] text-[#062C30]/75">
                          {t(story.readingTime)}
                        </span>
                        <Link
                          to={`/stories?story=${story.contentId}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F6B73] hover:text-[#062C30]"
                        >
                          <span>{t(navData.ui.readMore)}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#8A6A10]" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* STYLE A: ARCHITECTURE — Visual Gallery over Subtle Stone Detail Backdrop */}
      <section className="relative z-10 overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/38 py-20 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              light
              eyebrow={t(homeData.gallery.eyebrow)}
              title={
                lang === 'ta'
                  ? 'கட்டிடக்கலை மற்றும் சிற்பக் காட்சிகள்'
                  : 'Architecture & Visual Archive'
              }
              subtitle={t(homeData.gallery.subtitle)}
            />
            <Link
              to="/architecture"
              className="inline-flex items-center gap-2 border border-[#E5B63A] bg-[#F8F3E4]/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F6B73] hover:bg-[#0F6B73] hover:text-[#F8F3E4]"
            >
              <span>
                {lang === 'ta'
                  ? 'கட்டிடக்கலை ஆய்வு'
                  : 'Interactive Architecture'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="relative z-10">
          <ImageGallery
            items={architectureData.items}
            onViewSources={openSources}
          />
        </div>
      </section>

      {/* STYLE A: TEMPLE CITY — Full-Bleed Panoramic View with Floating Ivory Typography */}
      <section className="relative z-10 flex min-h-[72vh] items-center overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/42">
        <div className="absolute inset-0 bg-gradient-to-r from-[#062C30]/72 via-[#062C30]/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl border-l-2 border-[#E5B63A] pl-6 sm:pl-8">
            <SectionTitle
              light
              eyebrow={
                lang === 'ta'
                  ? 'மலையும் நகரமும்'
                  : 'Sacred Hill & Civic Identity'
              }
              title={
                lang === 'ta'
                  ? 'கோயில் நகரம்: திருச்செங்கோடு'
                  : 'The Temple City: Tiruchengode'
              }
              subtitle={
                lang === 'ta'
                  ? 'மாதிரி உள்ளடக்கம்: திருச்செங்கோடு நகரத்தின் வீதிகள், தீர்த்தங்கள், இலக்கிய மரபு மற்றும் மலைக்கோயிலுடனான வரலாற்றுப் பிணைப்பை ஆராயுங்கள்.'
                  : 'DEMO CONTENT: Journey from the red-granite summit down through the stepped mandapams, car streets, and historic quarters of Tiruchengode.'
              }
            />
            <div className="mt-8">
              <Link
                to="/temple-city"
                className="inline-flex items-center gap-3 border border-[#E5B63A] bg-[#0F6B73] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F8F3E4] hover:bg-[#062C30]"
              >
                <span>
                  {lang === 'ta'
                    ? 'நகர வரலாற்றை ஆராய்க'
                    : 'Explore Tiruchengode'}
                </span>
                <ArrowRight className="h-4 w-4 text-[#F2D98A]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STYLE C: SOURCES — Translucent Archival Glass over Full-Width Library Desk */}
      <section className="relative z-10 overflow-hidden border-t border-[#E5B63A]/50 bg-[#062C30]/20 py-24 sm:py-28">
        <div className="relative z-10 mx-auto max-w-3xl border border-[#E5B63A] bg-[#F8F3E4]/84 px-6 py-12 text-center shadow-2xl backdrop-blur-md sm:px-12">
          <SectionTitle
            align="center"
            eyebrow={t(homeData.sourcesIntro.eyebrow)}
            title={t(homeData.sourcesIntro.title)}
            subtitle={t(homeData.sourcesIntro.description)}
          />
          <div className="mt-8">
            <Link
              to="/sources"
              className="inline-flex items-center gap-3 border border-[#E5B63A] bg-[#0F6B73] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#F8F3E4] transition-colors hover:bg-[#062C30]"
            >
              <BookOpen className="h-4 w-4 text-[#F2D98A]" />
              <span>{t(homeData.sourcesIntro.cta)}</span>
              <ArrowRight className="h-4 w-4 text-[#F2D98A]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
