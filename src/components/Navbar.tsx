import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {NavLink} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';

const NAV_ITEMS = [
  {to: '/', en: 'Home', bn: 'হোম'},
  {to: '/features', en: 'Features', bn: 'ফিচার'},
  {to: '/update', en: 'Updates', bn: 'আপডেট'},
  {to: '/stickers', en: 'Stickers', bn: 'স্টিকার'},
  {to: '/wallpapers', en: 'Wallpapers', bn: 'ওয়ালপেপার'},
  {to: '/jarvis', en: 'Jarvis AI', bn: 'জার্ভিস AI'},
  {to: '/vs', en: 'Compare', bn: 'তুলনা'},
  {to: '/how-to-use', en: 'How to Use', bn: 'ব্যবহারবিধি'},
  {to: '/news', en: 'News', bn: 'সংবাদ'},
  {to: '/others', en: 'Others', bn: 'অন্যান্য'},
];

export function Navbar() {
  const {lang, toggleLang, t} = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B0F19]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C5CFF] to-[#36D1FF] text-xs font-extrabold text-white shadow-sm">
            E
          </span>
          <span>EMO Keys</span>
        </NavLink>

        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({isActive}) =>
                `whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                  isActive
                    ? 'text-[#36D1FF] font-semibold border-b-2 border-[#36D1FF]'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {t(item.en, item.bn)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-[#36D1FF]/60 hover:text-[#36D1FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={t('Switch language to Bangla', 'Switch language to English')}
          >
            {lang === 'en' ? 'EN / বাং' : 'বাং / EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex xl:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 text-slate-200 hover:border-slate-500 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-800/80 bg-[#0B0F19]/95 px-4 py-3">
          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({isActive}) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#36D1FF]/15 text-[#36D1FF] border border-[#36D1FF]/35'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`
                }
              >
                {t(item.en, item.bn)}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
