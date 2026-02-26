export type Topping = {
  id: string;
  name: string;
  price: number;
};

export type PizzaBase = {
  id: string;
  name: string;
  size: "small" | "medium" | "large";
  basePrice: number;
};

export type PizzaProduct = {
  id: string;
  name: string;
  description: string;
  image: string;
  base: PizzaBase;
  defaultToppings: string[];
};

export type CartItem = {
  id: string;
  productId: string | null;
  customName?: string;
  base: PizzaBase;
  toppings: Topping[];
  quantity: number;
  price: number;
};

export type OrderStatus = "pending" | "preparing" | "baking" | "on_the_way" | "delivered";

export type Order = {
  id: string;
  userId: string | null;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
};
