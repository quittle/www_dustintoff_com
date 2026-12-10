import { mkdir, writeFile } from "node:fs/promises";
import pngToIco from "png-to-ico";
import sharp from "sharp";

// png-to-ico on a single PNG also embeds an uncompressed 256px entry
// (~270KB), so resize to exactly the sizes browsers request and pass
// those in. The .ico is generated into dist/ at build time and is
// never checked in.
const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map((size) =>
    sharp("resources/images/favicon.png").resize(size, size).png().toBuffer(),
  ),
);
await mkdir("dist", { recursive: true });
await writeFile("dist/favicon.ico", await pngToIco(pngs));
