export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  event: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "SV Studios turned our wedding into a film we can relive forever. Every frame felt like a story, not a photograph.",
    name: "Priya & Karthik",
    event: "Wedding · Avadi",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "The candid moments they captured made us emotional all over again. Truly a team that cares about the details.",
    name: "Divya & Ravi",
    event: "Reception · Chennai",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "From the drone shots to the premium album, everything felt effortless. Our families still talk about the highlight film.",
    name: "Anita & Suresh",
    event: "Wedding · Paruthipattu",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "They understood our story before the event even began. The photos feel personal, warm and completely us.",
    name: "Meghna & Arjun",
    event: "Engagement · Chennai",
    rating: 5,
  },
];