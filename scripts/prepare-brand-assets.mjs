import { mkdir, copyFile } from "node:fs/promises";
import sharp from "sharp";

await mkdir("resources", { recursive: true });
await copyFile("src/Logos/B.png", "resources/icon.png");

// Capacitor Assets uses a large square splash source and generates Android densities.
await sharp("resources/splash.svg")
  .png()
  .toFile("resources/splash.png");

console.log("Prepared Baskar app icon and branded splash artwork.");
