// Basit servis çalışanı: uygulamanın telefona yüklenebilmesini sağlar.
// Önbellek tutmaz, böylece güncellemeler hemen görünür.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => e.respondWith(fetch(e.request)));
