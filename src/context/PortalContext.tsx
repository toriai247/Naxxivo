import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import type {FeedData, Lang, StickersManifest} from '../types/portal';

interface EndpointCheck {
  ok: boolean;
  status: number;
  latencyMs: number;
  checkedAt: string;
}

interface PortalContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (en: string, bn?: string) => string;
  feed: FeedData | null;
  feedLoading: boolean;
  feedError: string | null;
  feedStatus: EndpointCheck | null;
  stickersManifest: StickersManifest | null;
  stickersLoading: boolean;
  stickersError: string | null;
  stickersStatus: EndpointCheck | null;
  activeThemeId: string;
  setActiveThemeId: (id: string) => void;
  refreshFeeds: () => Promise<void>;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const LANG_KEY = 'emo_keys_lang_v1';
const FEED_CACHE_KEY = 'emo_keys_feed_cache_v36';
const STICKERS_CACHE_KEY = 'emo_keys_stickers_cache_v1';

export function PortalProvider({children}: {children: React.ReactNode}) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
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

    await Promise.all([fetchFeed(), fetchStickers()]);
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
        feed,
        feedLoading,
        feedError,
        feedStatus,
        stickersManifest,
        stickersLoading,
        stickersError,
        stickersStatus,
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
