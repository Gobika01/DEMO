import { Link, useLocation } from 'react-router-dom';
import { MapPin, BookOpen, Landmark, ArrowRight, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import LanguageSwitcher from './LanguageSwitcher';
import navData from '../data/navigation.json';
import { PAGE_VIDEOS } from '../data/pageVideos';

export default function Footer() {
  const { t, lang } = useLanguage();
  const isHome = Boolean(PAGE_VIDEOS[useLocation().pathname]);
  const bgImg = getImage('stoneCorridor');

  return (
    <footer
      className={`relative overflow-hidden border-t-2 border-[#D9A21B] text-[#FBF3DF] ${
        isHome ? 'bg-[#30241D]/65' : 'bg-[#30241D]'
      }`}
    >
      {/* Warm Heritage Texture Overlay (home page shows the background video instead) */}
      {!isHome && (
        <div className="absolute inset-0">
          <img
            src={bgImg.src}
            alt={t(bgImg.alt)}
            className="h-full w-full object-cover opacity-20"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30241D] via-[#30241D]/88 to-[#8E1B1B]/70" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Prototype Disclosure Strip inside Footer */}
        <div className="mb-12 flex items-start gap-3 border border-[#D9A21B]/50 bg-[#8E1B1B]/55 p-4 text-xs leading-relaxed text-[#FFFDF7] backdrop-blur-xs">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E9DDC8]" aria-hidden="true" />
          <p>{t(navData.ui.prototypeBanner)}</p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#D9A21B] bg-[#8E1B1B] text-[#FBF3DF]">
                <Landmark className="h-5 w-5 text-[#E9DDC8]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif-display text-lg font-bold tracking-[0.16em] text-[#E9DDC8]">
                  {t(navData.brand.code)}
                </p>
                <p className="text-xs text-[#E2BE73]">
                  {lang === 'ta' ? navData.brand.templeTa : navData.brand.templeEn}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#E9DDC8]/90">
              {t(navData.footer.tagline)}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-serif-display text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A21B]">
              {t(navData.footer.navigationHeading)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navData.navLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-[#E9DDC8]/90 transition-colors hover:text-[#FFFDF7]"
                  >
                    <ArrowRight className="h-3 w-3 text-[#D9A21B]" aria-hidden="true" />
                    <span>{t(item.label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Temple Location */}
          <div>
            <h3 className="font-serif-display text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A21B]">
              {t(navData.footer.locationHeading)}
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-[#E9DDC8]/90">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D9A21B]" aria-hidden="true" />
              <p className="leading-relaxed">{t(navData.footer.locationDetails)}</p>
            </div>
            <div className="mt-6">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-[#D9A21B]">
                {t(navData.footer.languageHeading)}
              </h4>
              <div className="mt-2">
                <LanguageSwitcher dark />
              </div>
            </div>
          </div>

          {/* Sources Section */}
          <div>
            <h3 className="font-serif-display text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A21B]">
              {t(navData.footer.sourcesHeading)}
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-[#E9DDC8]/90">
              <BookOpen className="mt-1 h-4 w-4 shrink-0 text-[#D9A21B]" aria-hidden="true" />
              <p className="leading-relaxed">{t(navData.footer.sourcesNote)}</p>
            </div>
            <Link
              to="/sources"
              className="mt-5 inline-flex items-center gap-2 border border-[#D9A21B] bg-[#8E1B1B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFDF7] transition-colors hover:bg-[#D9A21B] hover:text-[#30241D]"
            >
              <span>{t(navData.ui.openFullSources)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E2BE73]/25 pt-6 text-center text-xs text-[#E9DDC8]/75">
          <p>{t(navData.footer.copyright)}</p>
        </div>
      </div>
    </footer>
  );
}
