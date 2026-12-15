// Tiny static server for local play: node serve.ts -> http://localhost:8080
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "game");
const TYPES: Record<string, string> = {
  ".html": "text/html", ".js": "text/javascript",
  ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg"
};
createServer((req, res) => {
  const path = normalize(join(root, (req.url || "/").split("?")[0]));
  const file = path === root || !existsSync(path)
    ? join(root, "index.html") : path;
  res.writeHead(200, { "content-type": TYPES[extname(file)] || "text/plain" });
  res.end(readFileSync(file));
}).listen(8080, () => console.log("Pair & Peer at http://localhost:8080"));
