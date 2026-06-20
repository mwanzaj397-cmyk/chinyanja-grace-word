import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { MainShell } from './components/layout/MainShell';
import { Toaster } from 'sonner';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));

import { 
  MorePage 
} from './pages/Placeholders';

import { BiblePage } from './pages/BiblePage';
import { PrayersPage } from './pages/PrayersPage';
import { MoodAdvicePage } from './pages/MoodAdvicePage';
import { QuizPage } from './pages/QuizPage';
import { HymnsPage } from './pages/HymnsPage';
import { DevotionalsPage } from './pages/DevotionalsPage';
import { TvPage } from './pages/TvPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen bg-white dark:bg-black">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<MainShell />}>
                <Route index element={<Home />} />
                <Route path="bible" element={<BiblePage />} />
                <Route path="quiz" element={<QuizPage />} />
                <Route path="prayers" element={<PrayersPage />} />
                <Route path="devotionals" element={<DevotionalsPage />} />
                <Route path="hymns" element={<HymnsPage />} />
                <Route path="mood" element={<MoodAdvicePage />} />
                <Route path="tv" element={<TvPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="admin" element={<AdminPage />} />
                <Route path="more" element={<MorePage />} />
              </Route>
            </Routes>
          </Suspense>
          <Toaster position="top-center" />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
