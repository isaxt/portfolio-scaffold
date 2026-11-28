/**
 * Everything on /play. Add a sketchbook spread, poster or type experiment by
 * adding an entry here; the filter chips only show kinds that have entries.
 */
export type PlayKind = "Art" | "Sketchbook" | "Poster" | "Type";

export type PlayPiece = {
  id: string;
  title: string;
  year?: string;
  kind: PlayKind;
  images: string[]; // paths under /public; more than one renders as a series
};

export const PLAY_KINDS: PlayKind[] = ["Art", "Sketchbook", "Poster", "Type"];

export const PLAY: PlayPiece[] = [
  {
    id: "perception",
    title: "Perception",
    year: "2022",
    kind: "Art",
    images: ["/art/eyes_series.jpg", "/art/ears_series.jpg", "/art/mouth_series.jpg"],
  },
  { id: "implanted", title: "implanted (flesh circuit)", year: "2022", kind: "Art", images: ["/art/Arm_Series.jpg"] },
  {
    id: "organs",
    title: "sorry i left my organs at home i need to go back",
    kind: "Art", // TODO: add the year
    images: ["/art/body_case.jpg", "/art/body_inside.jpg"],
  },
  { id: "slipper", title: "Piccola Pantofola (Little Slipper)", year: "2021", kind: "Art", images: ["/art/shoe_print.jpg"] },
  {
    id: "entangled",
    title: "Entangled",
    year: "2022",
    kind: "Art",
    images: ["/art/fish_1.jpg", "/art/fish_2.jpg", "/art/fish_3.jpg"],
  },
  { id: "sicut-et-nos", title: "Sicut Et Nos Aetate", year: "2022", kind: "Art", images: ["/art/skull.jpg"] },
  { id: "relief-print", title: "Relief Print", year: "2022", kind: "Art", images: ["/art/red_print.jpg"] },
  { id: "still-life", title: "Untitled", year: "2021", kind: "Art", images: ["/art/still_life.jpg"] },

  // Examples of the other kinds, once the images are in /public/play/:
  // { id: "sketchbook-01", title: "Sketchbook spread", year: "2025", kind: "Sketchbook", images: ["/play/sketchbook-01.jpg"] },
  // { id: "poster-01", title: "Poster series", year: "2025", kind: "Poster", images: ["/play/poster-01.jpg"] },
  // { id: "type-01", title: "Type specimen", year: "2025", kind: "Type", images: ["/play/type-01.jpg"] },
];
