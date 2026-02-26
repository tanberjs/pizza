import { PizzaBase, PizzaProduct, Topping } from "./types";

export const TOPPINGS: Topping[] = [
  { id: "pepperoni", name: "Pepperoni", price: 2 },
  { id: "mushrooms", name: "Mushrooms", price: 1.5 },
  { id: "onions", name: "Onions", price: 1 },
  { id: "olives", name: "Olives", price: 1.5 },
  { id: "jalapenos", name: "Jalapeños", price: 1.5 },
  { id: "basil", name: "Fresh Basil", price: 1.2 }
];

export const BASES: PizzaBase[] = [
  { id: "margherita-m", name: "Margherita", size: "medium", basePrice: 10 },
  { id: "pepperoni-m", name: "Pepperoni", size: "medium", basePrice: 12 },
  { id: "veggie-m", name: "Veggie", size: "medium", basePrice: 11 }
];

export const PIZZAS: PizzaProduct[] = [
  {
    id: "margherita",
    name: "Neo Margherita",
    description: "San Marzano tomatoes, fior di latte, basil, olive oil.",
    image: "/images/margherita.jpg",
    base: BASES[0],
    defaultToppings: ["basil"]
  },
  {
    id: "pepperoni",
    name: "Hyper Pepperoni",
    description: "Loaded with crispy pepperoni and molten cheese.",
    image: "/images/pepperoni.jpg",
    base: BASES[1],
    defaultToppings: ["pepperoni"]
  },
  {
    id: "veggie",
    name: "Galaxy Veggie",
    description: "Colorful seasonal vegetables on a light tomato base.",
    image: "/images/veggie.jpg",
    base: BASES[2],
    defaultToppings: ["mushrooms", "onions", "olives"]
  }
];
