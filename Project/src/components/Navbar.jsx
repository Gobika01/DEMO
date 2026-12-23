import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Landmark } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import navData from '../data/navigation.json';
import { PAGE_VIDEOS } from '../data/pageVideos';

export default function Navbar() {
  const { t, lang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = Boolean(PAGE_VIDEOS[location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`absolute top-0 right-0 left-0 z-50 transition-all duration-400 ${
        isHome && !mobileOpen
          ? 'border-b border-[#E9C766]/50 bg-[#F8F3E4]/65'
          : scrolled || mobileOpen
          ? 'border-b border-[#E9C766] bg-[#F8F3E4]/95 shadow-sm backdrop-blur-md'
          : 'border-b border-[#E9C766]/60 bg-[#FFFDF7]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 xl:max-w-[96rem] xl:gap-3 xl:px-6">
        {/* Brand */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-3 xl:shrink-0"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5B63A] bg-[#0F6B73] text-[#FFFDF7] transition-colors group-hover:bg-[#04282B]">
            <Landmark className="h-5 w-5 text-[#E9DDC8]" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-serif-display whitespace-nowrap text-base font-bold tracking-[0.18em] text-[#0F6B73]">
                {t(navData.brand.code)}
              </span>
              <span className="hidden sm:inline-block h-3 w-[1px] bg-[#E5B63A]" />
              <span className="hidden sm:inline-block text-[10px] font-semibold leading-tight tracking-[0.14em] uppercase text-[#8A6A10] xl:max-w-[8.5rem]">
                {t(navData.brand.location)}
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#04282B]">
              {lang === 'ta' ? navData.brand.templeTa : navData.brand.templeEn}
            </p>
          </div>
        </Link>

        {/* Desktop Minimal Floating Navigation */}
        <nav
          className="hidden xl:flex items-center justify-center gap-1 justify-self-center"
          aria-label={
            lang === 'ta' ? 'முதன்மை வழிசெலுத்தல்' : 'Main navigation'
          }
        >
          {navData.navLinks.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative ${lang === 'ta' ? 'px-2.5 text-[13px] xl:px-2 xl:text-xs 2xl:px-3 2xl:text-[13px]' : 'px-3 text-sm xl:px-1.5 xl:text-[13px] 2xl:px-3 2xl:text-sm'} py-2 font-semibold tracking-wide transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#0F6B73]'
                    : 'text-[#04282B]/85 hover:text-[#0F6B73]'
                }`
              }
            >
              {({ isActive }) => (
                <span>
                  <span>{t(item.label)}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[#E5B63A]"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Language Toggle & Mobile Drawer Button */}
        <div className="flex items-center gap-3 xl:justify-self-end">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex xl:hidden items-center justify-center border border-[#E9C766] bg-[#FFFDF7] p-2 text-[#04282B] hover:border-[#0F6B73] hover:text-[#0F6B73] cursor-pointer"
            aria-label={
              lang === 'ta' ? 'பட்டியலைத் திற' : 'Toggle navigation menu'
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E9C766] bg-[#F8F3E4]/98 backdrop-blur-md xl:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
              aria-label={
                lang === 'ta' ? 'கைபேசி வழிசெலுத்தல்' : 'Mobile navigation'
              }
            >
              {navData.navLinks.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `border-b border-[#E9C766]/45 py-3.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-l-2 border-l-[#0F6B73] bg-[#E9DDC8]/60 pl-3 text-[#0F6B73]'
                        : 'text-[#04282B] hover:text-[#0F6B73]'
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              ))}
              <div className="mt-4 flex items-center justify-between pt-2 sm:hidden">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2F5256]">
                  {t(navData.footer.languageHeading)}
                </span>
                <LanguageSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
