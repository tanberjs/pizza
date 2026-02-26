import { create } from "zustand";
import { CartItem, Order, PizzaBase, Topping } from "./types";
import { TOPPINGS } from "./sampleData";

type State = {
  cart: CartItem[];
  orders: Order[];
  currentUserId: string | null;
};

type Actions = {
  setUser: (userId: string | null) => void;
  addToCart: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  placeOrder: () => Order | null;
  calculatePrice: (base: PizzaBase, toppings: Topping[], quantity?: number) => number;
  availableToppings: () => Topping[];
};

export const useStore = create<State & Actions>((set, get) => ({
  cart: [],
  orders: [],
  currentUserId: null,

  setUser: (userId) => set({ currentUserId: userId }),

  addToCart: (item) =>
    set((state) => ({
      cart: [
        ...state.cart,
        {
          ...item,
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`
        }
      ]
    })),

  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) => (item.id === id ? { ...item, quantity } : item))
    })),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id)
    })),

  clearCart: () => set({ cart: [] }),

  placeOrder: () => {
    const { cart, currentUserId, orders } = get();
    if (!cart.length) return null;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order: Order = {
      id: `${Date.now()}`,
      userId: currentUserId,
      items: cart,
      total,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    set({
      orders: [order, ...orders],
      cart: []
    });
    return order;
  },

  calculatePrice: (base, toppings, quantity = 1) => {
    const toppingsTotal = toppings.reduce((sum, t) => sum + t.price, 0);
    return (base.basePrice + toppingsTotal) * quantity;
  },

  availableToppings: () => TOPPINGS
}));
