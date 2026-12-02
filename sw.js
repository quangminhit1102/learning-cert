const VERSION = "2026-11-18-22";
const CACHE = "lc-static-" + VERSION;
const BOOKS = [
  {
    dir: "github-copilot-gh300/",
    chapters: [
      "ch01-overview.html",
      "ch02-responsible.html",
      "ch03-ide.html",
      "ch04-cli-advanced.html",
      "ch05-data-architecture.html",
      "ch06-prompt-engineering.html",
      "ch07-productivity.html",
      "ch08-privacy.html"
    ]
  },
  {
    dir: "ai-transformation-leader-ab731/",
    chapters: [
      "ch01-genai-foundations.html",
      "ch02-prompting-grounding.html",
      "ch03-secure-ai-ml.html",
      "ch04-copilot-apps.html",
      "ch05-extend-build.html",
      "ch06-foundry-tools.html",
      "ch07-responsible-ai.html",
      "ch08-adoption-licensing.html"
    ]
  }
];

const BASE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "404.html",
  "assets/shell.css",
  "assets/shell.js",
  "assets/quiz.js",
  "assets/cards.js",
  "assets/diagrams.js",
  "assets/mock.js",
  "assets/pwa.js",
  "assets/firebase-config.js",
  "assets/sync.js",
  "assets/version.js",
  "assets/favicon.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/data/library.js"
];

const PRECACHE = BASE.concat(
  BOOKS.flatMap((book) =>
    [
      book.dir + "index.html",
      book.dir + "mock.html",
      book.dir + "wrong.html",
      book.dir + "data/book.js"
    ]
      .concat(book.chapters.map((file) => book.dir + "chapters/" + file))
      .concat(book.chapters.map((file, i) => book.dir + "data/ch" + String(i + 1).padStart(2, "0") + ".js"))
  )
);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => null)))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          if (request.mode === "navigate") return caches.match("./index.html");
          return new Response("", { status: 503, statusText: "Offline" });
        });
    })
  );
});
