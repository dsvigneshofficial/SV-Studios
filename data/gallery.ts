export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  aspect: string;
  width: number;
  height: number;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "wedding-01",
    src: "/images/gallery/gallery-01.png",
    alt: "Bride and groom portrait during the wedding ceremony in Chennai",
    category: "Wedding",
    aspect: "2 / 3",
    width: 1024,
    height: 1536,
  },
  {
    id: "wedding-02",
    src: "/images/gallery/gallery-02.png",
    alt: "Candid wedding couple moment captured by SV Studios",
    category: "Wedding",
    aspect: "3 / 2",
    width: 1536,
    height: 1024,
  },
  {
    id: "reception-01",
    src: "/images/gallery/gallery-03.png",
    alt: "Couple portrait at a wedding reception in Avadi",
    category: "Reception",
    aspect: "4 / 5",
    width: 1122,
    height: 1402,
  },
  {
    id: "engagement-01",
    src: "/images/gallery/gallery-04.png",
    alt: "Engagement celebration photograph with warm tones",
    category: "Engagement",
    aspect: "6 / 5",
    width: 1374,
    height: 1145,
  },
  {
    id: "prewedding-01",
    src: "/images/gallery/gallery-05.png",
    alt: "Pre-wedding photoshoot frame with soft lighting",
    category: "Pre-Wedding",
    aspect: "4 / 5",
    width: 1121,
    height: 1403,
  },
  {
    id: "wedding-04",
    src: "/images/gallery/gallery-06.png",
    alt: "Beautiful bride portrait captured by SV Studios",
    category: "Wedding",
    aspect: "2 / 3",
    width: 1024,
    height: 1536,
  },
  {
    id: "reception-02",
    src: "/images/gallery/gallery-07.png",
    alt: "Reception celebration wide shot with the happy couple",
    category: "Reception",
    aspect: "3 / 2",
    width: 1536,
    height: 1024,
  },
  {
    id: "wedding-03",
    src: "/images/gallery/gallery-08.png",
    alt: "Traditional wedding portrait of the couple",
    category: "Wedding",
    aspect: "4 / 5",
    width: 1122,
    height: 1402,
  },
  {
    id: "wedding-05",
    src: "/images/gallery/gallery-09.png",
    alt: "Beautiful bride in an elegant wedding portrait",
    category: "Wedding",
    aspect: "3 / 2",
    width: 1536,
    height: 1024,
  },
  {
    id: "prewedding-02",
    src: "/images/gallery/gallery-10.png",
    alt: "Pre-wedding photoshoot frame of the couple",
    category: "Pre-Wedding",
    aspect: "3 / 2",
    width: 1536,
    height: 1024,
  },
  {
    id: "wedding-06",
    src: "/images/gallery/gallery-11.png",
    alt: "Beautiful bride portrait with soft light",
    category: "Wedding",
    aspect: "3 / 2",
    width: 1536,
    height: 1024,
  },
  {
    id: "prewedding-03",
    src: "/images/gallery/gallery-12.png",
    alt: "Pre-wedding photoshoot portrait of the couple",
    category: "Pre-Wedding",
    aspect: "2 / 3",
    width: 1024,
    height: 1536,
  },
  {
    id: "prewedding-04",
    src: "/images/gallery/gallery-13.png",
    alt: "Pre-wedding couple photograph with romantic mood",
    category: "Pre-Wedding",
    aspect: "2 / 3",
    width: 1024,
    height: 1536,
  },
];

export const galleryCategories = [
  "All",
  "Wedding",
  "Reception",
  "Engagement",
  "Pre-Wedding",
] as const;