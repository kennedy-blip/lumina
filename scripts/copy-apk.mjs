import fs from "node:fs";
import path from "node:path";

const releaseDir = path.resolve("public/releases");
fs.mkdirSync(releaseDir, { recursive: true });

const candidates = [
  "android/app/build/outputs/apk/release/app-release.apk",
  "android/app/build/outputs/apk/debug/app-debug.apk",
];

const found = candidates.find((p) => fs.existsSync(path.resolve(p)));
if (!found) {
  console.log("No built APK found yet. Run Android Gradle build first.");
  process.exit(0);
}

const dest = path.join(releaseDir, "lumina.apk");
fs.copyFileSync(path.resolve(found), dest);
console.log(`Copied ${found} -> ${dest}`);
