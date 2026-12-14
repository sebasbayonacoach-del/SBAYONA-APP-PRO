// ============================================================
// BAYONA — Service Worker (PWA offline)
// Shell precacheado + cache con revalidación para el resto (media, wasm…).
// Con esto la app abre sin red y el registro de series funciona offline
// (los datos viven en el dispositivo y se sincronizan después).
// ============================================================
const CACHE = "bayona-shell-v58";
const SHELL = [
  "./media/app-now-20261015.webp",
  "./media/instructor-demos.json", "./js/instructors.js",
  "./js/data/proplayer-catalog-audit.js",
  "./js/family-video-catalog.js", "./js/ui/family-gallery.js", "./css/family-video-gallery.css",
  "./js/backup.js", "./js/progreso.js", "./js/shoot.js",
  "./css/pro.css", "./css/proplayer-video-preview.css", "./css/coach-elite.css", "./css/coach-visual-360.css",
  "./css/luxe.css", "./css/reminders.css",
  // Marca unificada con la web: capa de tipografía y paleta + sus .woff2.
  "./css/bayona-brand.css", "./css/auth.css",
  "./fonts/montserrat-normal-400-latin.woff2", "./fonts/montserrat-normal-700-latin.woff2",
  "./fonts/montserrat-normal-800-latin.woff2", "./fonts/montserrat-normal-900-latin.woff2",
  "./fonts/montserrat-normal-400-latin-ext.woff2",
  "./fonts/montserrat-normal-700-latin-ext.woff2", "./fonts/montserrat-normal-800-latin-ext.woff2",
  "./fonts/montserrat-normal-900-latin-ext.woff2",
  "./fonts/montserrat-italic-700-latin.woff2", "./fonts/montserrat-italic-800-latin.woff2",
  "./fonts/montserrat-italic-900-latin.woff2",
  "./fonts/inter-normal-300-latin.woff2", "./fonts/inter-normal-400-latin.woff2",
  "./fonts/inter-normal-500-latin.woff2", "./fonts/inter-normal-600-latin.woff2",
  "./fonts/inter-normal-700-latin.woff2", "./fonts/inter-normal-800-latin.woff2",
  "./fonts/inter-normal-400-latin-ext.woff2",
  "./fonts/inter-italic-latin.woff2", "./fonts/inter-italic-latin-ext.woff2",
  "./fonts/dm-mono-normal-400-latin.woff2", "./fonts/dm-mono-normal-500-latin.woff2",
  "./fonts/dm-mono-normal-400-latin-ext.woff2",
  "./js/ui/landing.js", "./js/ui/landing-boot.js", "./js/ui/auth-gate.js", "./js/app-loader.js", "./js/theme.js", "./js/entitlements.js", "./js/now.js", "./js/planner.js", "./js/game/areas.js", "./js/game/ranks.js", "./js/game/missions.js", "./js/integrations/catalog.js", "./js/integrations/native-context.js", "./js/integrations/auto-sync.js",
  "./js/gym/model.js", "./js/gym/store.js", "./js/gym/acceso.js", "./js/gym/informes.js", "./js/gym/pagos.js",
  "./js/ui/centro.js", "./js/ui/cuotas.js", "./js/ui/agenda.js",
  "./js/ui/acceso.js",  "./js/ui/portal.js", "./js/ui/informes.js",
  "./js/comandos.js", "./js/ui/command.js",
  "./css/fitness.css", "./js/ui/fitness.js", "./js/ui/planner.js",
  "./css/dashboard.css", "./js/ui/dashboard.js", "./js/recipeImage.js",
  "./js/rest-clock.js", "./css/coach.css", "./js/coach/ai-core.js", "./js/coach/ai.js",
  "./js/personalization.js", "./js/cycle.js", "./js/ui/personal.js", "./css/personal.css",
  "./js/pwa.js", "./js/notifications/daily.js", "./js/sync/config.js", "./js/sync/supabase.js", "./js/sync/identity.js", "./js/sync/profile.js", "./js/sync/outbox.js", "./js/sync/workouts.js", "./js/sync/coaching.js", "./js/nutricion-db.js", "./js/data/alimentos.json",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css", "./css/aurum.css", "./css/motion.css",
  "./fonts/fonts.css",
  "./fonts/instrument-sans-pxiTypc9vs.woff2",
  "./fonts/newsreader-cY9AfjOCX1.woff2", "./fonts/newsreader-cY9XfjOCX1.woff2",
  "./fonts/space-mono-i7dPIFZifj.woff2", "./fonts/space-mono-i7dMIFZifj.woff2",
  "./js/main.js", "./js/move.js", "./js/state.js", "./js/data.js", "./js/shop-catalog.js", "./js/engine.js", "./js/rewards.js",
  "./js/i18n.js", "./js/consents.js", "./js/phygital.js", "./js/media.js", "./js/bridge.js",
  "./js/onboarding.js", "./js/face.js", "./js/avatar3d.js", "./js/ui.js", "./js/avatar.js", "./js/world.js", "./js/fallback2d.js",
  "./js/ui/shared.js", "./js/ui/one.js", "./js/ui/coach-experience.js", "./js/ui/coach-visual-360.js", "./js/data/trainingym-overview.js", "./js/ui/affiliate-v12.js", "./js/ui/cinematics.js", "./js/ui/training.js", "./js/ui/proplayer-library.js", "./js/ui/proplayer-preview.js", "./js/ui/trainingym-audit.js", "./trainingym/catalog.json", "./js/ui/nutrition.js",
  "./js/ui/recovery.js", "./js/ui/mind.js", "./js/ui/plan.js", "./js/ui/armory.js",
  "./js/ui/progress.js", "./js/ui/core.js", "./js/ui/more.js",
  "./js/ui/hoy.js", "./js/ui/trabajo.js", "./js/ui/coachos.js", "./js/ui/appearance.js", "./js/ui/first-run-tour.js", "./js/ui/motion.js",
  "./js/sync/account.js", "./js/hoy.js", "./js/contexto.js", "./js/coachos.js", "./js/medidas.js",
  "./js/timeline.js", "./js/nutricion.js", "./js/sync/mirror.js",
  "./js/coach/coachStub.js", "./js/coach/replies.js", "./js/seguridad-guion.js", "./js/data/offlineQueue.js",
  "./js/diary/sessionDiary.js", "./js/health/healthMap.js", "./js/health/healthUI.js",
  "./js/vision/boot.js", "./js/vision/pose.js", "./js/vision/repCounter.js", "./js/vision/angles.js",
  "./js/vision/formScore.js", "./js/vision/retarget.js",
  "./vendor/three.module.js",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
];

self.addEventListener("install", (e) => {
  // `cache.addAll()` es TODO O NADA: si UNA sola entrada da 404, la
  // promesa se rechaza, el `install` falla y la app se queda SIN
  // OFFLINE sin decir nada. Por eso se cachea de uno en uno: un
  // recurso que falte no puede tumbar el precache entero.
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((ruta) =>
        c.add(new Request(ruta, { cache: "reload" })).catch(() => {
          console.warn("[sw] no se pudo precachear", ruta);
        })
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("bayona-shell-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const path = new URL(req.url).pathname;
  // API dinámica y biblioteca privada: nunca cachear respuestas como si fueran shell.
  // Especialmente importante para /api/cloud-status.js: offline debe fallar como API,
  // no devolver index.html ni una respuesta obsoleta.
  if (path.startsWith("/api/") || path.includes("/private-trainingym/")) {
    e.respondWith(fetch(req));
    return;
  }
  const isCode = /\.(js|css|html|webmanifest|json)$/.test(path) || req.mode === "navigate";
  if (isCode) {
    // NETWORK-FIRST para código: una app que evoluciona nunca debe servir JS/CSS viejos
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => { /* cuota */ });
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : new Response("Sin conexión", { status: 503 }))))
    );
    return;
  }
  // Los vídeos con Range deben mantener la semántica 206 del origen.
  // Servir una entrada 200 de CacheStorage a una petición Range rompe el seek.
  if (req.headers?.has?.("range")) {
    e.respondWith(fetch(req).catch(() => new Response("Vídeo no disponible sin conexión", {
      status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    })));
    return;
  }

  // Solo guardar medios pequeños de apoyo; nunca descargar MP4 completos
  // al caché general. Los vídeos se reproducen en streaming desde su origen.
  const cacheableMedia = /\.(?:png|jpe?g|webp|avif|svg|ico|woff2?|wasm)$/i.test(path);
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && cacheableMedia) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => { /* cuota */ });
        }
        return res;
      }).catch(() => new Response("Recurso no disponible sin conexión", {
        status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      }));
    })
  );
});

// APP 7.0 — Receptor de Web Push. Se ejecuta incluso si la página está cerrada.
// No suscribe dispositivos, envía mensajes ni solicita permiso por sí mismo.
// Acepta únicamente eventos tipados desde el servidor con consentimiento validado.
// El contenido que ve la pantalla bloqueada es fijo y no incluye datos privados.
const BAYONA_PUSH_TYPES = Object.freeze({
  morning: {
    title: "BAYONA · Tu día",
    body: "Tienes una acción pendiente. Abre BAYONA para consultarla.",
    route: "./index.html?go=daily",
  },
  preTraining: {
    title: "BAYONA · Entrenamiento",
    body: "Revisa tu sesión cuando sea buen momento para ti.",
    route: "./index.html?go=training",
  },
  evening: {
    title: "BAYONA · Cierre",
    body: "Puedes registrar cómo fue tu día en BAYONA.",
    route: "./index.html?go=daily",
  },
});

self.addEventListener("push", (event) => {
  let payload;
  try { payload = event.data?.json(); } catch { return; }
  if (payload?.source !== "bayona" || payload?.version !== 1) return;
  const type = Object.hasOwn(BAYONA_PUSH_TYPES, payload?.type) ? payload.type : null;
  if (!type || typeof payload?.day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(payload.day)) return;
  const item = BAYONA_PUSH_TYPES[type];
  // No se utiliza title/body/url enviados por terceros. Son fijos y del mismo origen.
  event.waitUntil(self.registration.showNotification(item.title, {
    body: item.body,
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: `bayona-push:${type}:${payload.day}`,
    renotify: false,
    data: { url: item.route },
  }));
});

// Un aviso solo navega a rutas de la propia aplicación tras pulsarlo el usuario.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const relative = event.notification.data?.url || "./index.html?go=daily";
  const target = new URL(relative, self.registration.scope);
  if (target.origin !== self.location.origin) return;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const sameApp = windows.find((client) => new URL(client.url).origin === target.origin);
    if (sameApp) {
      try { await sameApp.navigate(target.href); return await sameApp.focus(); } catch { /* ventana cerrada */ }
    }
    return self.clients.openWindow(target.href);
  })());
});
