import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Reads the pixel size of a JPEG, PNG or WebP in /public at build time, so
 * images can render at their real aspect ratio without anyone typing
 * widths and heights into the data files. Server-only: it uses the
 * filesystem.
 */
export function imageSize(publicPath: string): { width: number; height: number } {
  const buf = readFileSync(path.join(process.cwd(), "public", publicPath));

  // PNG: width/height live in the IHDR chunk
  if (buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // WebP (lossy VP8, lossless VP8L, extended VP8X)
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }

  // JPEG: walk the markers until a start-of-frame segment
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    let rotated = false; // EXIF orientation 5-8 means the photo displays sideways
    while (i < buf.length) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = buf[i + 1]!;
      if (marker === 0xe1 && buf.toString("ascii", i + 4, i + 8) === "Exif") {
        rotated = exifRotated(buf, i + 10);
      }
      const isSOF = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSOF) {
        const height = buf.readUInt16BE(i + 5);
        const width = buf.readUInt16BE(i + 7);
        return rotated ? { width: height, height: width } : { width, height };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }

  throw new Error(`imageSize: unsupported or unreadable image ${publicPath}`);
}

/** True when the EXIF orientation tag says the image is rotated 90 degrees. */
function exifRotated(buf: Buffer, tiff: number): boolean {
  const le = buf.toString("ascii", tiff, tiff + 2) === "II";
  const u16 = (o: number) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
  const u32 = (o: number) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
  const ifd = tiff + u32(tiff + 4);
  const count = u16(ifd);
  for (let n = 0; n < count; n++) {
    const entry = ifd + 2 + n * 12;
    if (u16(entry) === 0x0112) return u16(entry + 8) >= 5;
  }
  return false;
}
