import { copyFile, cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(new URL("../public/", import.meta.url), dist, { recursive: true });
await copyFile(new URL("../src/worker.mjs", import.meta.url), new URL("../dist/_worker.js", import.meta.url));
console.log(`Built ${fileURLToPath(dist)}`);
