import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

interface FeedItem {
  id: string;
  revision: number;
  category: string;
  versionTag?: string;
  isPinned?: boolean;
  publishedAt?: string;
  url?: string;
  title: string;
  titleBn?: string;
  summary: string;
  summaryBn?: string;
}

interface FeedJson {
  siteName: string;
  feedRevision: number;
  updatedAt: string;
  latestBanner?: Record<string, string>;
  items: FeedItem[];
}

function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function vercelStaticFallbackPlugin(): Plugin {
  return {
    name: 'vercel-static-fallbacks',
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      const feedPath = path.resolve(__dirname, 'public/feed.json');
      const srcAssets = path.resolve(__dirname, 'src/assets');
      const distAssets = path.join(distDir, 'src/assets');

      if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
        fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
      }

      if (!fs.existsSync(indexPath) || !fs.existsSync(feedPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf-8');
      const feedData = JSON.parse(fs.readFileSync(feedPath, 'utf-8')) as FeedJson;

      const feedRoutes: Array<{slug: string; category: string; title: string; desc: string}> = [
        {
          slug: 'update',
          category: 'update',
          title: 'Updates & Changelog — EMO Keys',
          desc: 'Latest EMO Keys v3.5+ version updates, Jarvis Voice upgrade, Emo Stickers, and changelog synced from /feed.json.',
        },
        {
          slug: 'features',
          category: 'feature',
          title: 'Features — EMO Keys Smart Keyboard',
          desc: 'Avro Phonetic, Probhat, EMO Jarvis AI, TikTok HD Saver, 26 Themes & 9 HD EMO Companions, Free-Roam Pet, Stickers, and Live Wallpapers.',
        },
        {
          slug: 'news',
          category: 'news',
          title: 'News & Announcements — EMO Keys',
          desc: 'Official EMO Keys announcements, Vercel migration update, tips, and zero-cloud privacy guarantees.',
        },
        {
          slug: 'others',
          category: 'other',
          title: 'Privacy, Permissions & FAQ — EMO Keys',
          desc: '100% on-device privacy policy, permissions transparency, gallery folder paths, and Feed Domain setup guide.',
        },
      ];

      const spaRoutes: Array<{slug: string; title: string; desc: string}> = [
        {
          slug: 'wallpapers',
          title: 'Live Keyboard Video Wallpapers — EMO Keys',
          desc: 'Browse compressed HD looping video keyboard wallpapers with interactive original keyboard typing and auto-matched key color presets synced via /wallpapers.json.',
        },
        {
          slug: 'stickers',
          title: 'Anime EMO Sticker Studio — EMO Keys',
          desc: 'Preview and download 512px transparent Anime EMO stickers and Banglish chat packs synced via /stickers.json.',
        },
        {
          slug: 'try',
          title: 'Try EMO Keys Live — Virtual Phone Keyboard Demo',
          desc: 'Test Avro Phonetic, Probhat, English, 26 themes, 9 living EMO companions, and tap effects live in a virtual phone keyboard.',
        },
        {
          slug: 'jarvis',
          title: 'EMO Jarvis AI Voice Assistant — EMO Keys',
          desc: 'Hands-free on-device Bangla & English voice replies, smart AI keyboard actions, and continuous Jarvis mode.',
        },
        {
          slug: 'vs',
          title: 'EMO Keys vs Other Keyboards — Comparison',
          desc: 'See how EMO Keys compares on Avro Phonetic accuracy, living EMO companions, video wallpapers, and zero-cloud privacy.',
        },
        {
          slug: 'how-to-use',
          title: 'How to Enable & Use EMO Keys — Setup Guide',
          desc: 'Step-by-step setup guide for enabling EMO Keys on Android, syncing stickers & live wallpapers, and configuring themes.',
        },
      ];

      const applyMeta = (html: string, title: string, desc: string) =>
        html
          .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
          .replace(
            /<meta name="description" content=".*?" \/>/,
            `<meta name="description" content="${escapeHtml(desc)}" />`
          )
          .replace(
            /<meta property="og:title" content=".*?" \/>/,
            `<meta property="og:title" content="${escapeHtml(title)}" />`
          )
          .replace(
            /<meta property="og:description" content=".*?" \/>/,
            `<meta property="og:description" content="${escapeHtml(desc)}" />`
          );

      for (const route of feedRoutes) {
        const items = feedData.items.filter((item) => item.category === route.category);
        const articlesHtml = items
          .map(
            (item) => `
          <article id="${escapeHtml(item.id)}" data-category="${escapeHtml(item.category)}" data-version="${escapeHtml(item.versionTag || '')}">
            <h2>${escapeHtml(item.title)}</h2>
            ${item.titleBn ? `<p lang="bn">${escapeHtml(item.titleBn)}</p>` : ''}
            <p>${escapeHtml(item.summary)}</p>
            ${item.summaryBn ? `<p lang="bn">${escapeHtml(item.summaryBn)}</p>` : ''}
            <time datetime="${escapeHtml(item.publishedAt || '')}">${escapeHtml(item.publishedAt || '')}</time>
          </article>`
          )
          .join('\n');

        const fallbackPayload = JSON.stringify({
          siteName: feedData.siteName,
          feedRevision: feedData.feedRevision,
          updatedAt: feedData.updatedAt,
          category: route.category,
          items,
        });

        let pageHtml = applyMeta(baseHtml, route.title, route.desc);
        const injection = `<div id="root"><main class="sr-only" aria-hidden="true"><h1>${escapeHtml(route.title)}</h1>${articlesHtml}</main></div>\n    <script type="application/json" id="kb-feed">${fallbackPayload.replace(/</g, '\\u003c')}</script>`;
        pageHtml = pageHtml.replace('<div id="root"></div>', injection);

        fs.writeFileSync(path.join(distDir, `${route.slug}.html`), pageHtml, 'utf-8');
      }

      for (const route of spaRoutes) {
        const pageHtml = applyMeta(baseHtml, route.title, route.desc);
        fs.writeFileSync(path.join(distDir, `${route.slug}.html`), pageHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), vercelStaticFallbackPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
