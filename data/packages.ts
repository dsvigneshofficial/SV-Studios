export interface PackageFeature {
  label: string;
  included: boolean;
}

export interface StudioPackage {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  popular: boolean;
  features: string[];
}

export const packages: StudioPackage[] = [
  {
    id: "essential",
    name: "Essential",
    price: "₹27,500/-",
    subtitle: "Beautiful Beginnings",
    popular: false,
    features: [
      "Traditional Photography — 2 Sessions",
      "Edited Photographs",
      "Album — Standard",
      "Online Delivery",
    ],
  },
  {
    id: "classic",
    name: "Classic",
    price: "₹46,500/-",
    subtitle: "More Than Memories",
    popular: true,
    features: [
      "Traditional Photography — 2 Sessions",
      "Traditional Videography — 2 Sessions",
      "Edited Video & Photos",
      "Album — Standard",
      "Online Delivery",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹1,05,000/-",
    subtitle: "Every Moment, Every Angle",
    popular: false,
    features: [
      "Full Photo & Video Coverage — 2 Sessions",
      "Candid Photography",
      "Candid Videography",
      "Drone Coverage",
      "Edited Video & Photos",
      "Album — Premium",
      "Online Delivery",
    ],
  },
];

export function getPackageById(id: string | null): StudioPackage | undefined {
  if (!id) return undefined;
  return packages.find((p) => p.id === id);
}
export interface PackageGroup {
  id: string;
  title: string;
  note: string;
  packages: StudioPackage[];
}

export const packageGroups: PackageGroup[] = [
  {
    id: "single-session",
    title: "Single session packages",
    note: "One event. Reception only, engagement only, or a wedding where everything happens in one session.",
    packages: [
      {
        id: "single-essential",
        name: "Essential",
        price: "₹13,500/-",
        subtitle: "Beautiful Beginnings",
        popular: false,
        features: ["Traditional Photography", "Edited Photographs", "Album — Standard", "Online Delivery"],
      },
      {
        id: "single-classic",
        name: "Classic",
        price: "₹22,000/-",
        subtitle: "More Than Memories",
        popular: true,
        features: [
          "Traditional Photography",
          "Traditional Videography",
          "Edited Video & Photos",
          "Album — Standard",
          "Online Delivery",
        ],
      },
      {
        id: "single-premium",
        name: "Premium",
        price: "₹59,500/-",
        subtitle: "Every Moment, Every Angle",
        popular: false,
        features: [
          "Traditional Photography",
          "Candid Photography",
          "Traditional Videography",
          "Candid Videography",
          "Drone Coverage",
          "Edited Video & Photos",
          "Album — Premium",
          "Online Delivery",
        ],
      },
    ],
  },
  {
    id: "two-sessions",
    title: "Two session packages",
    note: "Two events, usually the wedding and the reception. This is what most couples book.",
    packages,
  },
  {
    id: "luxury-royal",
    title: "Luxury and Royal",
    note: "Full coverage with candid team, pre-wedding shoot and films. Both include a MakeMyTrip honeymoon voucher worth ₹15,000.",
    packages: [
      {
        id: "luxury",
        name: "Luxury",
        price: "₹1,35,000/-",
        subtitle: "Complete Cinematic Experience",
        popular: false,
        features: [
          "Traditional + Candid Photo & Video — 2 Sessions",
          "Drone Coverage — 1 Session",
          "Pre-wedding Couple Photoshoot",
          "Cinematic Wedding Highlight Film",
          "2 Instagram Reels",
          "Premium Wedding Album",
          "Online Gallery & Full Digital Delivery",
          "MakeMyTrip Honeymoon Voucher — ₹15,000",
        ],
      },
      {
        id: "royal",
        name: "Royal",
        price: "₹1,65,000/-",
        subtitle: "The Complete Wedding Story",
        popular: false,
        features: [
          "Traditional + Candid Photo & Video — 2 Sessions",
          "Pre-wedding Photoshoot + Cinematic Song Shoot",
          "Cinematic Teaser + Save-the-Date Video",
          "4 Instagram Reels",
          "2 Premium Albums + 2 Replica Mini Albums",
          "Couple / Family Photo Frames + Premium Album Box",
          "Online Gallery & Full Digital Delivery",
          "MakeMyTrip Honeymoon Voucher — ₹15,000",
        ],
      },
    ],
  },
];
