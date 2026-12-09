import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  FAMILY_VIDEO_CATEGORIES, isFamilyVideoReference, familyVideoPage,
} from "../js/family-video-catalog.js";

const origin = "https://acajakbiebfp9udy.public.blob.vercel-storage.com/proplayer/";
const record = (pos, nombre, tipo, muscle, profile = [], effort = [], state = "ok") => ({
  pos, nombre, tipo, grupo_muscular: muscle,
  perfil_resistencia: profile, nivel_esfuerzo: effort, etiquetas: [],
  video_url: origin + pos + ".mp4",
  video_disponible_local: true, estado_media: state,
});
const entries = [
  record(1, "Sentadilla en casa", "Fuerza", "Piernas", ["Autocarga"], ["Ligero"]),
  record(2, "Movilidad de espalda", "Movilidad", "Espalda", [], ["Muy suave"]),
  record(3, "Cardio suave", "Cardio", "Cardiorrespiratorio", [], ["Asequible"]),
  record(4, "Elevación de cadera", "Fuerza", "Glúteos", ["Autocarga"], ["Moderado"]),
  record(5, "Vídeo repetido", "Fuerza", "Piernas", ["Autocarga"], ["Ligero"], "duplicate"),
  record(6, "Vídeo no disponible", "Fuerza", "Piernas", ["Autocarga"], ["Ligero"], "error"),
];
const first = entries[0];
assert.ok(isFamilyVideoReference(first));
assert.equal(isFamilyVideoReference({ ...first, video_url: "http://acajakbiebfp9udy.public.blob.vercel-storage.com/proplayer/1.mp4" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_url: "https://evil.example.com/proplayer/1.mp4" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_url: "javascript:alert(1)" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_url: "https://acajakbiebfp9udy.public.blob.vercel-storage.com.evil.example.com/proplayer/1.mp4" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_url: origin + "../secrets.mp4" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_url: origin + "1.mp4?token=abc" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_url: origin + "1.webm" }), false);
assert.equal(isFamilyVideoReference({ ...first, video_disponible_local: false }), false);
assert.equal(isFamilyVideoReference(entries[4]), false);
assert.equal(isFamilyVideoReference(entries[5]), false);
assert.equal(isFamilyVideoReference(null), false);

assert.deepEqual(FAMILY_VIDEO_CATEGORIES.map(x => x.id),
  ["todos", "casa", "movilidad", "suave", "fuerza", "cardio"]);
assert.equal(familyVideoPage(entries).total, 4);
assert.deepEqual(familyVideoPage(entries, { category: "casa" }).entries.map(x => x.pos), [1, 4]);
assert.deepEqual(familyVideoPage(entries, { category: "movilidad" }).entries.map(x => x.pos), [2]);
assert.deepEqual(familyVideoPage(entries, { category: "suave" }).entries.map(x => x.pos), [1, 2, 3]);
assert.deepEqual(familyVideoPage(entries, { category: "fuerza" }).entries.map(x => x.pos), [1, 4]);
assert.deepEqual(familyVideoPage(entries, { category: "cardio" }).entries.map(x => x.pos), [3]);
assert.deepEqual(familyVideoPage(entries, { query: "gluteos" }).entries.map(x => x.pos), [4]);
assert.deepEqual(familyVideoPage(entries, { query: "ESPALDA" }).entries.map(x => x.pos), [2]);
assert.deepEqual(familyVideoPage(entries, { query: "sentadilla" }).entries.map(x => x.pos), [1]);
assert.equal(familyVideoPage(entries, { query: "nada", category: "casa" }).total, 0);
assert.deepEqual(familyVideoPage(entries, { pageSize: 2, page: 2 }).entries.map(x => x.pos), [3, 4]);
assert.equal(familyVideoPage(entries, { pageSize: 2, page: 99 }).page, 2);
assert.equal(familyVideoPage([], { page: -1 }).pages, 1);
assert.equal(familyVideoPage(entries, { category: "desconocido" }).total, 4);

const file = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const library = file("js/ui/proplayer-library.js");
const affiliate = file("js/ui/affiliate-v12.js");
const training = file("js/ui/training.js");
const html = file("index.html");
const worker = file("sw.js");
const gallery = file("js/ui/family-gallery.js");
assert.match(library, /import \{ renderFamilyVideoGallery \} from "\.\/family-gallery\.js"/);
assert.match(library, /onPlay: record => playVideo\(record\)/);
assert.match(affiliate, /family-gallery-open/);
assert.match(training, /family\\.training\\.open/);
assert.match(gallery, /aria-label/);
assert.match(gallery, /disposeProplayerPreviews/);
assert.match(gallery, /onAdvanced\?\.\(\)/);
assert.match(html, /css\/family-video-gallery\.css/);
assert.match(worker, /js\/family-video-catalog\.js/);
assert.match(worker, /js\/ui\/family-gallery\.js/);
assert.match(worker, /css\/family-video-gallery\.css/);
console.log("BAYONA APP 7.0: galería familiar, filtros, referencias seguras, acceso y PWA verificadas.");
