import {Suspense, lazy, useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {PortalProvider} from './context/PortalContext';
import {HomePage} from './pages/HomePage';

const TryKeyboardPage = lazy(() =>
  import('./pages/TryKeyboardPage').then((m) => ({default: m.TryKeyboardPage}))
);
const FeaturesPage = lazy(() =>
  import('./pages/FeaturesPage').then((m) => ({default: m.FeaturesPage}))
);
const UpdatePage = lazy(() =>
  import('./pages/UpdatePage').then((m) => ({default: m.UpdatePage}))
);
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({default: m.NewsPage})));
const OthersPage = lazy(() => import('./pages/OthersPage').then((m) => ({default: m.OthersPage})));
const StickersPage = lazy(() =>
  import('./pages/StickersPage').then((m) => ({default: m.StickersPage}))
);
const WallpapersPage = lazy(() =>
  import('./pages/WallpapersPage').then((m) => ({default: m.WallpapersPage}))
);
const JarvisPage = lazy(() => import('./pages/JarvisPage').then((m) => ({default: m.JarvisPage})));
const VsPage = lazy(() => import('./pages/VsPage').then((m) => ({default: m.VsPage})));
const HowToUsePage = lazy(() =>
  import('./pages/HowToUsePage').then((m) => ({default: m.HowToUsePage}))
);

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

function PageLoader() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-64 animate-pulse rounded-2xl border border-purple-200/70 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/70" />
    </div>
  );
}

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="emo-grid-bg min-h-screen flex flex-col bg-[#F7F4FF] text-[#1A1033] dark:bg-[#0B0914] dark:text-[#F5F3FF] transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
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
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </PortalProvider>
  );
}
