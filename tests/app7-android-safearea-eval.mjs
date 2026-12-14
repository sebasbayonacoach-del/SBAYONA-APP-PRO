import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const config = read("mobile/capacitor.config.ts");
const css = read("css/pro.css");
const gradle = read("mobile/android/app/build.gradle");
const workflow = read(".github/workflows/android-beta-build.yml");
assert.match(config,/SystemBars:\s*\{\s*insetsHandling:\s*'css'\s*\}/,"Capacitor 8 injects actual Android insets");
for (const mode of ["one-athlete-mode","one-coach-mode"]){
  assert.ok(css.includes("body.fitness-app."+mode+" #drawer[data-section]"),"specific "+mode+" drawer selector");
}
assert.match(css,/top:\s*calc\(var\(--pro-top\)\s*\+\s*var\(--bayona-safe-top\)\)/,"drawer stays below status bar + toolbar");
assert.match(css,/body\.fitness-app #topbar\s*\{[^}]*top:\s*var\(--bayona-safe-top\)/s,"toolbar respects status bar");
assert.match(css,/--bayona-safe-top:\s*var\(--safe-area-inset-top,\s*env\(safe-area-inset-top,\s*0px\)\)/,"safe-area browser fallback");
assert.match(gradle,/applicationIdSuffix "\.qa"/,"debug QA app isolated from existing installed app");
assert.match(workflow,/bayonaQaSideBySide=true/,"CI builds side-by-side APK");
assert.match(gradle,/versionCode 33/,"versionCode exceeds owner's preinstalled version 32");
console.log("Android safe area, contrast build path and isolated QA: 8 checks OK");
