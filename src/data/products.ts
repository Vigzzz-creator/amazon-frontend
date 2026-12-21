
import type { Product } from "../types/types";

export const products: Product[] = [
  // Electronics
  {
    id: 1,
    name: "Lenovo Laptop",
    price: 50000,
    image: "/images/laptop.jpg",
images: [
  "/images/laptop.jpg",
  "/images/laptop-side.jpg",
  "/images/laptop-back.jpg",
  "/images/laptop-keyboard.jpg",
],
    rating: 4.5,
    category: "Electronics",
    stock: 5,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 500,
    image: "/images/mouse.jpg",
    images: [
      "/images/mouse.jpg",
      "/images/mouse-side.jpg",
      "/images/mouse-top.jpg",
      "/images/mouse-bottom.jpg",
    ],
    rating: 4.2,
    category: "Electronics",
    stock: 25,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 1000,
    image: "/images/keyboard.jpg",
    images: [
      "/images/keyboard.jpg",
      "/images/keyboard-side.jpg",
      "/images/keyboard-keys.jpg",
      "/images/keyboard-back.jpg",
    ],
    rating: 4.7,
    category: "Electronics",
    stock: 15,
  },

  // Fashion
  {
    id: 4,
    name: "Men's Cotton T-Shirt",
    price: 599,
    image: "/images/tshirt.jpg",
    images: [
      "/images/tshirt.jpg",
      "/images/tshirt-front.jpg",
      "/images/tshirt-back.jpg",
      "/images/tshirt-detail.jpg",
    ],
    rating: 4.3,
    category: "Fashion",
    stock: 30,
  },

  // Home & Kitchen
  {
    id: 5,
    name: "Coffee Maker",
    price: 2499,
    image: "/images/coffee-maker.jpg",
    images: [
      "/images/coffee-maker.jpg",
      "/images/coffee-maker-side.jpg",
      "/images/coffee-maker-top.jpg",
      "/images/coffee-maker-detail.jpg",
    ],
    rating: 4.6,
    category: "Home & Kitchen",
    stock: 20,
  },

  // Books
  {
    id: 6,
    name: "JavaScript Programming Book",
    price: 799,
    image: "/images/javascript-book.jpg",

images: [
  "/images/javascript-book.jpg",
  "/images/javascript-book-back.jpg",
  "/images/javascript-book-inside.jpg",
  "/images/javascript-book-pages.jpg",
],
    rating: 4.8,
    category: "Books",
    stock:50,
  },
];
