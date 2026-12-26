import type { Product } from "@/types";

/** Sample products with rendered pictures. Replace them with the real range. */
export const products: Product[] = [
  {
    id: "1",
    name: "Kitchen Base Unit",
    slug: "kitchen-base-unit",
    description: "Drawers and a double cupboard under a pale stone worktop.",
    image: "/images/products/kitchen-base-unit.jpg",
    categoryId: "5",
  },
  {
    id: "2",
    name: "Tall Oven Unit",
    slug: "tall-oven-unit",
    description: "A full-height walnut unit with storage above and below the oven.",
    image: "/images/products/tall-oven-unit.jpg",
    categoryId: "5",
  },
  {
    id: "3",
    name: "Oak Lounge Chair",
    slug: "oak-lounge-chair",
    description: "An oak frame with deep sage cushions.",
    image: "/images/products/oak-lounge-chair.jpg",
    categoryId: "1",
  },
  {
    id: "4",
    name: "Slatted TV Console",
    slug: "slatted-tv-console",
    description: "A low walnut console with slatted oak doors.",
    image: "/images/products/slatted-tv-console.jpg",
    categoryId: "1",
  },
  {
    id: "5",
    name: "Three-Door Wardrobe",
    slug: "three-door-wardrobe",
    description: "Hanging space behind tall doors, with three drawers below.",
    image: "/images/products/three-door-wardrobe.jpg",
    categoryId: "2",
  },
  {
    id: "6",
    name: "Walnut Platform Bed",
    slug: "walnut-platform-bed",
    description: "A low walnut bed with a padded headboard.",
    image: "/images/products/walnut-platform-bed.jpg",
    categoryId: "2",
  },
  {
    id: "7",
    name: "Oak Dining Table",
    slug: "oak-dining-table",
    description: "An oak table with tapered legs and a matching walnut bench.",
    image: "/images/products/oak-dining-table.jpg",
    categoryId: "3",
  },
  {
    id: "8",
    name: "Study Desk",
    slug: "study-desk",
    description: "A walnut top with three forest green drawers.",
    image: "/images/products/study-desk.jpg",
    categoryId: "4",
  },
];
