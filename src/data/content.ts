import {
  LucideIcon,
  Sparkles,
  Shirt,
  Droplet,
  Truck,
  Clock10,
  ShieldCheck,
  ThumbsUp,
} from "lucide-react";

export type Service = {
  id: string;
  name: string;
  tagline: string;
  priceStarts: number;
  description: string;
  icon: LucideIcon;
  features: string[];
};

export const services: Service[] = [
  {
    id: "wash-fold",
    name: "Wash & Fold",
    tagline: "Laundry done. Week saved.",
    priceStarts: 120,
    description:
      "Everyday laundry washed with premium detergents, dried, folded, and packed like it's fresh from the store.",
    icon: Sparkles,
    features: ["Spot treatment", "Hypoallergenic wash", "Eco rinse"],
  },
  {
    id: "iron-press",
    name: "Iron & Press",
    tagline: "Wrinkles off. Confidence on.",
    priceStarts: 35,
    description:
      "Crisp, professional pressing for uniforms, office wear, and your favorite delicate fabrics.",
    icon: Shirt,
    features: ["Steam finish", "Delicate mode", "Protective covers"],
  },
  {
    id: "dry-clean",
    name: "Dry Cleaning",
    tagline: "Care for couture and suits.",
    priceStarts: 180,
    description:
      "Certified dry-cleaning technicians treat gowns, suits, and designer pieces with boutique-level care.",
    icon: Droplet,
    features: ["Ticket tracking", "Fabric-safe solvents", "Hand inspection"],
  },
  {
    id: "pickup-delivery",
    name: "Home Pickup & Delivery",
    tagline: "Fresh clothes delivered to your door.",
    priceStarts: 80,
    description:
      "Door-to-door laundry concierge with same-day slots available before 2PM.",
    icon: Truck,
    features: ["Live driver updates", "Weather-safe bags", "SMS alerts"],
  },
];

export const premiumBadges = [
  {
    title: "Same-day pickup available",
    icon: Clock10,
  },
  {
    title: "Supreme fabric safety",
    icon: ShieldCheck,
  },
  {
    title: "Thousands of happy households",
    icon: ThumbsUp,
  },
];

export const testimonials = [
  {
    name: "Andrea Lim",
    role: "Interior Stylist, Uptown Residences",
    feedback:
      "Laundry Shop Name is the only team I trust with my designer linens. They send photos, confirm stains, and deliver hotel-level folds.",
  },
  {
    name: "Coach Miguel Santos",
    role: "Head Coach, Eastside Athletics",
    feedback:
      "We run through 40kg of jerseys daily. They pick up after training and deliver before the next game. No misses in 18 months.",
  },
  {
    name: "Dr. Lea Fernandez",
    role: "Pediatrician",
    feedback:
      "Hypoallergenic wash + sealed bags means my twins’ clothes stay irritant-free. Their driver even helps carry baskets upstairs.",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1457084882212-4a6bb2240588?auto=format&fit=crop&w=900&q=80",
    alt: "Spotless folding table inside the shop",
  },
  {
    src: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80",
    alt: "Commercial-grade washers in a bright white room",
  },
  {
    src: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    alt: "Delivery crew loading fresh laundry into the van",
  },
  {
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
    alt: "Neatly pressed shirts hanging on wooden rack",
  },
  {
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    alt: "Customer lounge with soft gray seating",
  },
  {
    src: "https://images.unsplash.com/photo-1503602640374-84ff64344966?auto=format&fit=crop&w=900&q=80",
    alt: "Close-up of premium detergent setup",
  },
];

export const messengerLink = "https://m.me/laundryshopname";

export const coverageAreas = [
  "BGC & Uptown",
  "McKinley Hill",
  "Ayala South",
  "Makati CBD",
  "Rockwell",
  "Greenhills",
];

export const ratesPerKg = {
  standard: 90,
  express: 135,
};

export const perItemRates = [
  { label: "Polos / Blouses", price: 60 },
  { label: "Suits / Jackets", price: 250 },
  { label: "Bedsheets", price: 110 },
  { label: "Duvets", price: 320 },
];
