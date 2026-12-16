import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import navData from '../data/navigation.json';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          aria-label={t(navData.ui.backToTop)}
          title={t(navData.ui.backToTop)}
          className="fixed right-5 bottom-6 z-40 flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-3.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FFFDF7] shadow-lg transition-colors hover:bg-[#30241D] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 text-[#E9DDC8]" />
          <span className="hidden sm:inline">{t(navData.ui.backToTop)}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
