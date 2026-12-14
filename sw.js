// 《橘光關西・九日漫遊日誌》Service Worker（Cache-First 機上完全離線方案）
// ⚠️ 每次修改任何程式碼、資料檔或圖片資產時，務必將下方 CACHE_VERSION 加 1！
const CACHE_VERSION = "kansai-v2";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./quests.js",
  "./restaurants.js",
  "./app.js",
  "./manifest.json",
  "./assets/hero-kansai.jpg",
  "./assets/wood-cardbox.jpg",
  "./assets/travel-kit-banner.jpg",
  "./assets/day-locked-mystery.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/days/day1.jpg",
  "./assets/days/day2.jpg",
  "./assets/days/day3.jpg",
  "./assets/days/day4.jpg",
  "./assets/days/day5.jpg",
  "./assets/days/day6.jpg",
  "./assets/days/day7.jpg",
  "./assets/days/day8.jpg",
  "./assets/days/day9.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // 同源靜態檔案採 Cache-First（確保飛航模式重新整理依然秒開）
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_VERSION).then((cache) => cache.put(request, clone));
            }
            return response;
          })
          .catch(() => caches.match("./index.html"));
      })
    );
    return;
  }

  // Google Fonts 靜態快取（離線時優雅退回系統襯線與手寫字體）
  if (
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_VERSION).then((cache) => cache.put(request, clone));
            }
            return response;
          })
          .catch(() => new Response("", { status: 204 }));
      })
    );
  }
});
