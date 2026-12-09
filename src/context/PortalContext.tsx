import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import type {
  FeedData,
  Lang,
  PhotoWallpapersManifest,
  StickersManifest,
  WallpapersManifest,
} from '../types/portal';

interface EndpointCheck {
  ok: boolean;
  status: number;
  latencyMs: number;
  checkedAt: string;
}

export type UiTheme = 'light' | 'dark';

interface PortalContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (en: string, bn?: string) => string;
  uiTheme: UiTheme;
  setUiTheme: (theme: UiTheme) => void;
  toggleUiTheme: () => void;
  feed: FeedData | null;
  feedLoading: boolean;
  feedError: string | null;
  feedStatus: EndpointCheck | null;
  stickersManifest: StickersManifest | null;
  stickersLoading: boolean;
  stickersError: string | null;
  stickersStatus: EndpointCheck | null;
  wallpapersManifest: WallpapersManifest | null;
  wallpapersLoading: boolean;
  wallpapersError: string | null;
  wallpapersStatus: EndpointCheck | null;
  photoWallpapersManifest: PhotoWallpapersManifest | null;
  photoWallpapersLoading: boolean;
  photoWallpapersError: string | null;
  photoWallpapersStatus: EndpointCheck | null;
  activeThemeId: string;
  setActiveThemeId: (id: string) => void;
  refreshFeeds: () => Promise<void>;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const LANG_KEY = 'emo_keys_lang_v1';
const UI_THEME_KEY = 'emo_keys_ui_theme_v1';
const FEED_CACHE_KEY = 'emo_keys_feed_cache_v37';
const STICKERS_CACHE_KEY = 'emo_keys_stickers_cache_v2';
const WALLPAPERS_CACHE_KEY = 'emo_keys_wallpapers_cache_v1';
const PHOTO_WALLPAPERS_CACHE_KEY = 'emo_keys_photo_wallpapers_cache_v1';

export function PortalProvider({children}: {children: React.ReactNode}) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [uiTheme, setUiThemeState] = useState<UiTheme>(() => {
    try {
      return localStorage.getItem(UI_THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [feed, setFeed] = useState<FeedData | null>(null);
  const [feedLoading, setFeedLoading] = useState(true);
  const [feedError, setFeedError] = useState<string | null>(null);
  const [feedStatus, setFeedStatus] = useState<EndpointCheck | null>(null);

  const [stickersManifest, setStickersManifest] = useState<StickersManifest | null>(null);
  const [stickersLoading, setStickersLoading] = useState(true);
  const [stickersError, setStickersError] = useState<string | null>(null);
  const [stickersStatus, setStickersStatus] = useState<EndpointCheck | null>(null);

  const [wallpapersManifest, setWallpapersManifest] = useState<WallpapersManifest | null>(null);
  const [wallpapersLoading, setWallpapersLoading] = useState(true);
  const [wallpapersError, setWallpapersError] = useState<string | null>(null);
  const [wallpapersStatus, setWallpapersStatus] = useState<EndpointCheck | null>(null);

  const [photoWallpapersManifest, setPhotoWallpapersManifest] =
    useState<PhotoWallpapersManifest | null>(null);
  const [photoWallpapersLoading, setPhotoWallpapersLoading] = useState(true);
  const [photoWallpapersError, setPhotoWallpapersError] = useState<string | null>(null);
  const [photoWallpapersStatus, setPhotoWallpapersStatus] = useState<EndpointCheck | null>(null);

  const [activeThemeId, setActiveThemeId] = useState('emo_purple');

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'bn' : 'en');
  }, [lang, setLang]);

  const setUiTheme = useCallback((next: UiTheme) => {
    setUiThemeState(next);
    try {
      localStorage.setItem(UI_THEME_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleUiTheme = useCallback(() => {
    setUiTheme(uiTheme === 'light' ? 'dark' : 'light');
  }, [uiTheme, setUiTheme]);

  useEffect(() => {
    const root = document.documentElement;
    if (uiTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', uiTheme === 'dark' ? '#0B0914' : '#F5F0FF');
    }
  }, [uiTheme]);

  const t = useCallback(
    (en: string, bn?: string) => {
      if (lang === 'bn' && bn) return bn;
      return en;
    },
    [lang]
  );

  const refreshFeeds = useCallback(async () => {
    setFeedLoading(true);
    setStickersLoading(true);
    setWallpapersLoading(true);
    setPhotoWallpapersLoading(true);

    const fetchFeed = async () => {
      const start = performance.now();
      try {
        const res = await fetch('/feed.json', {cache: 'no-cache'});
        const latencyMs = Math.round(performance.now() - start);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as FeedData;
        setFeed(data);
        setFeedError(null);
        setFeedStatus({
          ok: true,
          status: res.status,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          localStorage.setItem(FEED_CACHE_KEY, JSON.stringify(data));
        } catch {
          // Ignore quota errors
        }
      } catch (err) {
        const latencyMs = Math.round(performance.now() - start);
        setFeedStatus({
          ok: false,
          status: 0,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          const cached = localStorage.getItem(FEED_CACHE_KEY);
          if (cached) {
            setFeed(JSON.parse(cached) as FeedData);
            setFeedError('Offline cache active');
            return;
          }
        } catch {
          // Ignore
        }
        setFeedError(err instanceof Error ? err.message : 'Failed to load /feed.json');
      } finally {
        setFeedLoading(false);
      }
    };

    const fetchStickers = async () => {
      const start = performance.now();
      try {
        const res = await fetch('/stickers.json', {cache: 'no-cache'});
        const latencyMs = Math.round(performance.now() - start);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as StickersManifest;
        setStickersManifest(data);
        setStickersError(null);
        setStickersStatus({
          ok: true,
          status: res.status,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          localStorage.setItem(STICKERS_CACHE_KEY, JSON.stringify(data));
        } catch {
          // Ignore quota errors
        }
      } catch (err) {
        const latencyMs = Math.round(performance.now() - start);
        setStickersStatus({
          ok: false,
          status: 0,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          const cached = localStorage.getItem(STICKERS_CACHE_KEY);
          if (cached) {
            setStickersManifest(JSON.parse(cached) as StickersManifest);
            setStickersError('Offline cache active');
            return;
          }
        } catch {
          // Ignore
        }
        setStickersError(err instanceof Error ? err.message : 'Failed to load /stickers.json');
      } finally {
        setStickersLoading(false);
      }
    };

    const fetchWallpapers = async () => {
      const start = performance.now();
      try {
        const res = await fetch('/wallpapers.json', {cache: 'no-cache'});
        const latencyMs = Math.round(performance.now() - start);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as WallpapersManifest;
        setWallpapersManifest(data);
        setWallpapersError(null);
        setWallpapersStatus({
          ok: true,
          status: res.status,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          localStorage.setItem(WALLPAPERS_CACHE_KEY, JSON.stringify(data));
        } catch {
          // Ignore quota errors
        }
      } catch (err) {
        const latencyMs = Math.round(performance.now() - start);
        setWallpapersStatus({
          ok: false,
          status: 0,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          const cached = localStorage.getItem(WALLPAPERS_CACHE_KEY);
          if (cached) {
            setWallpapersManifest(JSON.parse(cached) as WallpapersManifest);
            setWallpapersError('Offline cache active');
            return;
          }
        } catch {
          // Ignore
        }
        setWallpapersError(err instanceof Error ? err.message : 'Failed to load /wallpapers.json');
      } finally {
        setWallpapersLoading(false);
      }
    };

    const fetchPhotoWallpapers = async () => {
      const start = performance.now();
      try {
        const res = await fetch('/photo-wallpapers.json', {cache: 'no-cache'});
        const latencyMs = Math.round(performance.now() - start);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as PhotoWallpapersManifest;
        setPhotoWallpapersManifest(data);
        setPhotoWallpapersError(null);
        setPhotoWallpapersStatus({
          ok: true,
          status: res.status,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          localStorage.setItem(PHOTO_WALLPAPERS_CACHE_KEY, JSON.stringify(data));
        } catch {
          // Ignore quota errors
        }
      } catch (err) {
        const latencyMs = Math.round(performance.now() - start);
        setPhotoWallpapersStatus({
          ok: false,
          status: 0,
          latencyMs,
          checkedAt: new Date().toLocaleTimeString(),
        });
        try {
          const cached = localStorage.getItem(PHOTO_WALLPAPERS_CACHE_KEY);
          if (cached) {
            setPhotoWallpapersManifest(JSON.parse(cached) as PhotoWallpapersManifest);
            setPhotoWallpapersError('Offline cache active');
            return;
          }
        } catch {
          // Ignore
        }
        setPhotoWallpapersError(
          err instanceof Error ? err.message : 'Failed to load /photo-wallpapers.json'
        );
      } finally {
        setPhotoWallpapersLoading(false);
      }
    };

    await Promise.all([fetchFeed(), fetchStickers(), fetchWallpapers(), fetchPhotoWallpapers()]);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    refreshFeeds();
  }, [refreshFeeds]);

  return (
    <PortalContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        uiTheme,
        setUiTheme,
        toggleUiTheme,
        feed,
        feedLoading,
        feedError,
        feedStatus,
        stickersManifest,
        stickersLoading,
        stickersError,
        stickersStatus,
        wallpapersManifest,
        wallpapersLoading,
        wallpapersError,
        wallpapersStatus,
        photoWallpapersManifest,
        photoWallpapersLoading,
        photoWallpapersError,
        photoWallpapersStatus,
        activeThemeId,
        setActiveThemeId,
        refreshFeeds,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
