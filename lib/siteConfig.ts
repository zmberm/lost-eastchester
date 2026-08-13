import { resolveSiteUrl } from "@/lib/siteUrl";

export type MediaAsset = {
  src: string;
  alt: string;
  available: boolean;
  fallbackSrc?: string;
  video?: string;
  videoAvailable?: boolean;
  focalPoint?: string;
  tone?: "architecture" | "steak" | "seafood" | "sushi" | "detail";
};

const heroFallback = "/media/lost-exterior-hero.jpg";

export const siteConfig = {
  brand: {
    name: "LOST",
    descriptor: "Steak · Seafood · Sushi",
    location: "Eastchester, New York",
  },
  siteUrl: resolveSiteUrl(),
  reservationUrl: "#reservations",
  privateDiningUrl: "mailto:?subject=Private%20Dining%20at%20LOST",
  navigation: [
    { label: "Experience", href: "#experience" },
    { label: "Dining", href: "#dining" },
    { label: "Private Dining", href: "#private-dining" },
    { label: "Location", href: "#location" },
  ],
  contact: {
    address: null,
    phone: null,
    hours: null,
    directionsUrl: null,
    mapsUrl: null,
    instagramUrl: null,
  },
  media: {
    hero: {
      src: "/media/lost-exterior-night.jpg",
      video: "/media/lost-hero.mp4",
      available: true,
      videoAvailable: true,
      focalPoint: "50% 52%",
      alt: "The illuminated glasshouse exterior of LOST at night",
      tone: "architecture",
    },
    arrival: {
      src: "/media/lost-exterior-night.jpg",
      available: true,
      focalPoint: "50% 54%",
      alt: "The architectural arrival at LOST beneath its glasshouse",
      tone: "architecture",
    },
    glasshouse: {
      src: "/media/lost-glasshouse.jpg",
      fallbackSrc: heroFallback,
      video: "/media/lost-glasshouse.mp4",
      available: true,
      videoAvailable: false,
      focalPoint: "50% 50%",
      alt: "The candlelit dining room beneath LOST's glass roof",
      tone: "architecture",
    },
    steak: {
      src: "/media/lost-steak.jpg",
      available: true,
      focalPoint: "57% 55%",
      alt: "A sliced bone-in steak served with roasted garlic at LOST",
      tone: "steak",
    },
    seafood: {
      src: "/media/lost-seafood.jpg",
      available: true,
      focalPoint: "54% 55%",
      alt: "Lobster and seared scallops served at LOST",
      tone: "seafood",
    },
    sushi: {
      src: "/media/lost-sushi.jpg",
      available: true,
      focalPoint: "51% 58%",
      alt: "An omakase selection of nigiri and sashimi at LOST",
      tone: "sushi",
    },
    exteriorNight: {
      src: "/media/lost-exterior-night.jpg",
      fallbackSrc: heroFallback,
      video: "/media/lost-exterior.mp4",
      available: true,
      videoAvailable: false,
      focalPoint: "50% 54%",
      alt: "The illuminated LOST exterior after dark",
      tone: "architecture",
    },
    bar: {
      src: "/media/lost-bar.jpg",
      fallbackSrc: heroFallback,
      video: "/media/lost-bar.mp4",
      available: true,
      videoAvailable: false,
      focalPoint: "50% 50%",
      alt: "The warmly lit bar at LOST beneath the glasshouse",
      tone: "architecture",
    },
    detailOne: {
      src: "/media/lost-detail-01.jpg",
      available: false,
      alt: "A close architectural and table detail at LOST",
      tone: "detail",
    },
    detailTwo: {
      src: "/media/lost-detail-02.jpg",
      available: false,
      alt: "Candlelight and material detail at LOST",
      tone: "detail",
    },
    privateDining: {
      src: "/media/lost-private-dining.jpg",
      fallbackSrc: heroFallback,
      available: false,
      focalPoint: "68% 48%",
      alt: "An intimate private dining setting at LOST",
      tone: "architecture",
    },
  } satisfies Record<string, MediaAsset>,
} as const;
