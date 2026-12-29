import { photography } from "./content";
export interface Photo {
  src: string;
  alt: string;
  caption: string;
  responsive?: boolean;
}
// Reorder this array to change the featured sequence. Keep 3–5 photos featured.
export const featuredPhotos: Photo[] = [
  {
    src: "/photos/DSC03951-1800.webp",
    alt: "A mother smiles up at her baby as the sun sets behind them.",
    caption: "Mother and baby at sunset",
    responsive: true,
  },
  {
    src: "/photos/DSC03719-1800.webp",
    alt: "A toddler glances back while walking across a sunlit lawn.",
    caption: "Looking back",
    responsive: true,
  },
  {
    src: "/photos/DSC03816-1800.webp",
    alt: "Red maple leaves stand out against a blur of yellow leaves.",
    caption: "Autumn leaves",
    responsive: true,
  },
  {
    src: "/photos/DSC03839-1800.webp",
    alt: "A black-and-white close-up of the curls at the back of a child’s head.",
    caption: "Ringlets",
    responsive: true,
  },
  {
    src: "/photos/DSC04032-1800.webp",
    alt: "A mother holds a baby in a knit hat with strings of lights behind them.",
    caption: "Under the string lights",
    responsive: true,
  },
];

const archiveDetails = {
  "/assets/child-pond.jpg": {
    alt: "A toddler turns toward the camera beside a pond with a small waterfall.",
    caption: "By the pond",
  },
  "/assets/DSC01877.jpg": {
    alt: "A performer looks up at a flaming staff in the air above him.",
    caption: "Fire dance",
  },
  "/assets/aquarium.jpg": {
    alt: "Two people sit side by side beneath a curved aquarium window.",
    caption: "At the aquarium",
  },
  "/assets/golden-hour-profile.jpg": {
    alt: "The evening sun lights a woman’s face in profile.",
    caption: "Portrait at dusk",
  },
  "/assets/DSC01514.jpg": {
    alt: "A child in a blue dress is midair above outstretched hands on the beach.",
    caption: "Up in the air",
  },
  "/assets/DSC01728.jpg": {
    alt: "A child crouches to watch a man seated on a mat.",
    caption: "Front row seat",
  },
  "/assets/palm-walk.jpg": {
    alt: "A toddler walks between two people across the grass toward palm trees.",
    caption: "A walk toward the palms",
  },
  "/assets/baby-carrier.jpg": {
    alt: "A baby with a pink pacifier peeks out of a gray carrier.",
    caption: "Peeking out",
  },
  "/assets/DSC01125.jpg": {
    alt: "Eight people, including a baby and a toddler, pose on the beach.",
    caption: "Beach portrait",
  },
  "/assets/DSC01329.jpg": {
    alt: "A baby in a blue dress wears a small white bow.",
    caption: "White bow",
  },
  "/assets/DSC00849.jpg": {
    alt: "Four women laugh together on the beach with their arms around each other.",
    caption: "A walk on the beach",
  },
  "/assets/DSC01660.jpg": {
    alt: "An adult steadies a child on the sand and points toward the waves.",
    caption: "At the water’s edge",
  },
  "/assets/DSC01813.jpg": {
    alt: "A child smiles over folded arms while riding on a man’s shoulders.",
    caption: "Shoulder ride",
  },
} satisfies Record<
  (typeof photography)[number]["src"],
  Pick<Photo, "alt" | "caption">
>;

export const archivePhotos: Photo[] = [
  {
    src: "/photos/DSC03714-1800.webp",
    alt: "A child sitting on the grass looks to one side with a hand outstretched.",
    caption: "On the lawn",
    responsive: true,
  },
  ...photography.map(({ src }) => ({ src, ...archiveDetails[src] })),
];
export const photoSrcSet = (p: Photo) =>
  p.responsive
    ? [480, 960, 1800]
        .map((w) => `${p.src.replace("1800", String(w))} ${w}w`)
        .join(", ")
    : undefined;
