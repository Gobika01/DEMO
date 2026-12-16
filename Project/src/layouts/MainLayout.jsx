import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SourceDrawerModal from '../components/SourceDrawerModal';

export default function MainLayout() {
  const location = useLocation();
  const [sourceModal, setSourceModal] = useState({
    isOpen: false,
    sourceIds: [],
    contextTitle: '',
  });

  const openSources = (sourceIds = [], contextTitle = '') => {
    setSourceModal({
      isOpen: true,
      sourceIds,
      contextTitle,
    });
  };

  const closeSources = () => {
    setSourceModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F0E5] text-[#51473D]">
      <Navbar />

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <Outlet context={{ openSources }} />
        </motion.div>
      </main>

      <Footer />
      <ScrollToTop />

      <SourceDrawerModal
        isOpen={sourceModal.isOpen}
        onClose={closeSources}
        sourceIds={sourceModal.sourceIds}
        contextTitle={sourceModal.contextTitle}
      />
    </div>
  );
}
