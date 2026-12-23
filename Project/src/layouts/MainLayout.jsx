import { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ReadingProgress from '../components/ReadingProgress';
import SourceDrawerModal from '../components/SourceDrawerModal';
import PageVideoBackground from '../components/PageVideoBackground';
import { PAGE_VIDEOS } from '../data/pageVideos';

export default function MainLayout() {
  const location = useLocation();
  const { lang } = useLanguage();
  const [sourceModal, setSourceModal] = useState({
    isOpen: false,
    sourceIds: [],
    contextTitle: '',
    host: null,
  });

  // "View sources" opens the information right BELOW the button that was clicked.
  const openSources = (sourceIds = [], contextTitle = '') => {
    let host = null;
    try {
      document.querySelectorAll('.inline-sources-host').forEach((n) => n.remove());
      const ev = window.event;
      const target =
        ev && ev.target instanceof Element ? ev.target : document.activeElement;
      const btn = target && target.closest ? target.closest('button, a') : null;
      const anchor = btn && btn.parentElement;
      if (anchor && anchor.closest('main')) {
        host = document.createElement('div');
        host.className = 'inline-sources-host';
        host.style.cssText = 'flex-basis:100%;width:100%';
        anchor.insertAdjacentElement('afterend', host);
      }
    } catch (err) {
      host = null;
    }
    setSourceModal({ isOpen: true, sourceIds, contextTitle, host });
  };

  const closeSources = () => {
    document.querySelectorAll('.inline-sources-host').forEach((n) => n.remove());
    setSourceModal((prev) => ({ ...prev, isOpen: false, host: null }));
  };

  // close the sources panel when you go to another page
  useEffect(() => {
    closeSources();
  }, [location.pathname]);

  const pageVideo = PAGE_VIDEOS[location.pathname];

  return (
    <div
      className={`flex min-h-screen flex-col text-[#2F5256] ${
        pageVideo ? '' : 'bg-[#F8F3E4]'
      }`}
    >
      {pageVideo && (
        <PageVideoBackground
          key={location.pathname}
          src={pageVideo.src}
          poster={pageVideo.poster}
          label={
            lang === 'ta'
              ? 'திருச்செங்கோடு கோயில் பின்னணி வீடியோ'
              : 'Tiruchengode temple background video'
          }
        />
      )}
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[70] border border-[#E5B63A] bg-[#F8F3E4] px-4 py-2 text-sm font-semibold text-[#062C30] focus:not-sr-only"
      >
        {lang === 'ta' ? 'உள்ளடக்கத்திற்குச் செல்க' : 'Skip to content'}
      </a>
      <ReadingProgress />
      <Navbar />

      <main id="main-content" tabIndex="-1" className="flex-1">
        <Suspense
          fallback={
            <div
              role="status"
              className="flex min-h-[50vh] items-center justify-center bg-[#F8F3E4] px-4 text-center text-base text-[#062C30]"
            >
              {lang === 'ta' ? 'பக்கம் ஏற்றப்படுகிறது…' : 'Loading this section…'}
            </div>
          }
        >
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Outlet context={{ openSources }} />
          </motion.div>
        </Suspense>
      </main>

      <SourceDrawerModal
        isOpen={sourceModal.isOpen}
        onClose={closeSources}
        sourceIds={sourceModal.sourceIds}
        contextTitle={sourceModal.contextTitle}
        host={sourceModal.host}
      />

      <Footer />
      <ScrollToTop />
    </div>
  );
}
