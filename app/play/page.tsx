import { PlayGallery } from "@/components/play/PlayGallery";
import { PLAY } from "@/lib/data/play";
import { imageSize } from "@/lib/imageSize";
import { playProjects, toCard } from "@/lib/data/projects";

// Measures every image at build time so the gallery can show each piece at
// its real proportions. Adding work only means adding a path to play.ts.
export default function Play() {
  const pieces = PLAY.map((piece) => ({
    ...piece,
    images: piece.images.map((src) => ({ src, ...imageSize(src) })),
  }));
  return <PlayGallery pieces={pieces} installations={playProjects.map(toCard)} />;
}
