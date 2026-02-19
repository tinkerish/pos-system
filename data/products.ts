import { Product } from "@/lib/types";

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse",
    price: 799,
    stock: 10,

    image: "https://i.ibb.co/7dkZQWtG/wireless.avif",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard",
    price: 2999,
    stock: 5,
    image: "https://i.ibb.co/FLrsSYX1/keyboard.jpg",
  },
  {
    id: 3,
    name: "Gaming Headset",
    description: "Noise cancelling headset",
    price: 1999,
    stock: 0,
    image: "https://i.ibb.co/k2NwGf8T/headset.jpg",
  },
];
