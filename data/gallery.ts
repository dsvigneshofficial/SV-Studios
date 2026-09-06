export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  aspect: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "wedding-01",
    src: "/images/gallery/gallery-01.png",
    alt: "Wedding couple during their ceremony in Chennai",
    category: "Wedding",
    aspect: "4 / 5",
  },
  {
    id: "wedding-02",
    src: "/images/gallery/gallery-02.png",
    alt: "Candid wedding moment captured by SV Studios",
    category: "Wedding",
    aspect: "3 / 4",
  },
  {
    id: "reception-01",
    src: "/images/gallery/gallery-03.png",
    alt: "Golden-hour couple portrait at a reception",
    category: "Reception",
    aspect: "4 / 5",
  },
  {
    id: "engagement-01",
    src: "/images/gallery/gallery-04.png",
    alt: "Engagement celebration details and decor",
    category: "Engagement",
    aspect: "1 / 1",
  },
  {
    id: "prewedding-01",
    src: "/images/gallery/gallery-05.png",
    alt: "Pre-wedding photoshoot frame with warm tones",
    category: "Pre-Wedding",
    aspect: "3 / 4",
  },
  {
    id: "birthday-01",
    src: "/images/gallery/gallery-06.png",
    alt: "Birthday celebration photography coverage",
    category: "Birthday",
    aspect: "4 / 5",
  },
];

export const galleryCategories = [
  "All",
  "Wedding",
  "Reception",
  "Engagement",
  "Pre-Wedding",
  "Birthday",
] as const;