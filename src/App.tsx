import {useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {PortalProvider} from './context/PortalContext';
import {FeaturesPage} from './pages/FeaturesPage';
import {HomePage} from './pages/HomePage';
import {HowToUsePage} from './pages/HowToUsePage';
import {JarvisPage} from './pages/JarvisPage';
import {NewsPage} from './pages/NewsPage';
import {OthersPage} from './pages/OthersPage';
import {StickersPage} from './pages/StickersPage';
import {TryKeyboardPage} from './pages/TryKeyboardPage';
import {UpdatePage} from './pages/UpdatePage';
import {VsPage} from './pages/VsPage';
import {WallpapersPage} from './pages/WallpapersPage';

function ScrollToTop() {
  const {pathname, hash} = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'center'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="emo-grid-bg min-h-screen flex flex-col bg-[#F7F4FF] text-[#1A1033] dark:bg-[#0B0914] dark:text-[#F5F3FF] transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/try" element={<TryKeyboardPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/update" element={<UpdatePage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/stickers" element={<StickersPage />} />
              <Route path="/wallpapers" element={<WallpapersPage />} />
              <Route path="/jarvis" element={<JarvisPage />} />
              <Route path="/vs" element={<VsPage />} />
              <Route path="/how-to-use" element={<HowToUsePage />} />
              <Route path="/others" element={<OthersPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </PortalProvider>
  );
}
