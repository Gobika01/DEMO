import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import History from './pages/History';
import Stories from './pages/Stories';
import Architecture from './pages/Architecture';
import Highlights from './pages/Highlights';
import TempleCity from './pages/TempleCity';
import Sources from './pages/Sources';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/history" element={<History />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/highlights" element={<Highlights />} />
              <Route path="/temple-city" element={<TempleCity />} />
              <Route path="/sources" element={<Sources />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
