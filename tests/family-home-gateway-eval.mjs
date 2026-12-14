import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const fitness = source("js/ui/fitness.js");
const i18n = source("js/i18n.js");
const library = source("js/ui/proplayer-library.js");
const shared = source("js/ui/shared.js");

assert.match(fitness, /BUILDERS\.hoy=home/);
assert.match(fitness, /BUILDERS\.home=home/);
assert.match(fitness, /route\('library', t\('family\.cta\.title'\), t\('family\.cta\.copy'\), 'training'\)/);
assert.ok(fitness.indexOf("body.append(route('library'") < fitness.indexOf("body.append(el('div','fit-now-question'"),
  "The family gallery must appear before the secondary actions on actual athlete home");
assert.match(fitness, /b\.onclick=\(\)=>openSection\(key\)/);
assert.match(shared, /library:\s+\["PROPLAYER"/);
assert.match(library, /renderFamilyVideoGallery\(body, data/);
assert.match(i18n, /"family\.cta\.title":/);
assert.match(i18n, /"family\.cta\.copy":/);
console.log("APP 7.0: gallery linked from actual athlete home, with translated labels and existing route.");
