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