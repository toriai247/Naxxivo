import {Menu, Moon, Sun, X} from 'lucide-react';
import {useState} from 'react';
import {NavLink} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';

const NAV_ITEMS = [
  {to: '/', en: 'Home', bn: 'হোম'},
  {to: '/try', en: 'Try Keyboard', bn: 'ট্রাই কিবোর্ড'},
  {to: '/features', en: 'Features', bn: 'ফিচার'},
  {to: '/update', en: 'Updates', bn: 'আপডেট'},
  {to: '/stickers', en: 'Stickers', bn: 'স্টিকার'},
  {to: '/wallpapers', en: 'Wallpapers', bn: 'ওয়ালপেপার'},
  {to: '/jarvis', en: 'Jarvis', bn: 'জার্ভিস'},
  {to: '/vs', en: 'Compare', bn: 'তুলনা'},
  {to: '/how-to-use', en: 'Setup', bn: 'সেটআপ'},
  {to: '/news', en: 'News', bn: 'সংবাদ'},
  {to: '/others', en: 'Others', bn: 'অন্যান্য'},
];

export function Navbar() {
  const {lang, toggleLang, uiTheme, toggleUiTheme, t} = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-purple-200/80 bg-[#F7F4FF]/88 backdrop-blur-md dark:border-purple-900/50 dark:bg-[#0B0914]/88 transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1A1033] dark:text-white whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#36D1FF] text-xs font-extrabold text-white shadow-sm">
            E
          </span>
          <span>EMO Keys</span>
        </NavLink>

        <nav className="hidden xl:flex items-center gap-4 text-sm font-medium" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({isActive}) =>
                `whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                  isActive
                    ? 'text-[#6D28D9] dark:text-[#36D1FF] font-semibold border-b-2 border-[#7C3AED] dark:border-[#36D1FF]'
                    : 'text-[#524670] hover:text-[#1A1033] dark:text-slate-300 dark:hover:text-white'
                }`
              }
            >
              {t(item.en, item.bn)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleUiTheme}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-purple-200/90 bg-white/95 px-3 py-2 text-xs font-semibold text-[#3B1E78] hover:border-[#7C3AED] hover:text-[#6D28D9] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-slate-100 dark:hover:border-[#36D1FF] dark:hover:text-[#36D1FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={
              uiTheme === 'light'
                ? t('Switch to Dark Mode', 'ডার্ক মোড চালু করুন')
                : t('Switch to Light Mode', 'লাইট মোড চালু করুন')
            }
            title={uiTheme === 'light' ? t('Dark Mode', 'ডার্ক মোড') : t('Light Mode', 'লাইট মোড')}
          >
            {uiTheme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{uiTheme === 'light' ? t('Dark', 'ডার্ক') : t('Light', 'লাইট')}</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-purple-200/90 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#3B1E78] hover:border-[#7C3AED] hover:text-[#6D28D9] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-slate-100 dark:hover:border-[#36D1FF] dark:hover:text-[#36D1FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={t('Switch language to Bangla', 'Switch language to English')}
          >
            {lang === 'en' ? 'EN / বাং' : 'বাং / EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex xl:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-purple-200/90 bg-white/95 text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-slate-200 dark:hover:border-slate-500 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-purple-200/80 bg-[#F7F4FF]/98 dark:border-purple-900/50 dark:bg-[#0B0914]/96 px-4 py-3">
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
                      ? 'bg-[#7C3AED]/12 text-[#6D28D9] border border-[#7C3AED]/30 dark:bg-[#36D1FF]/15 dark:text-[#36D1FF] dark:border-[#36D1FF]/35'
                      : 'text-[#524670] hover:bg-purple-100/70 hover:text-[#1A1033] dark:text-slate-300 dark:hover:bg-purple-950/60 dark:hover:text-white'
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
