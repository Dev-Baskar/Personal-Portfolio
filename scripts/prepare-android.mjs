import { cp, mkdir, rm } from "node:fs/promises";

const files = ["index.html", "style.css", "script.js", "src"];

await rm("www", { recursive: true, force: true });
await mkdir("www", { recursive: true });

for (const file of files) {
  await cp(file, `www/${file}`, { recursive: true });
}

console.log("Portfolio website copied to www/ for Capacitor.");
