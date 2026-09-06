export interface Service {
  id: string;
  title: string;
  detail: string;
}

export const services: Service[] = [
  {
    id: "photography",
    title: "Photography",
    detail: "Traditional & Candid",
  },
  {
    id: "videography",
    title: "Videography",
    detail: "Traditional & Candid",
  },
  {
    id: "drone",
    title: "Drone Coverage",
    detail: "Aerial Shots",
  },
  {
    id: "albums",
    title: "Wedding Albums",
    detail: "Premium Quality",
  },
  {
    id: "editing",
    title: "Edited Videos",
    detail: "Photos & Films",
  },
];