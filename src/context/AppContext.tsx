import { createContext, useContext, useState, type ReactNode } from "react";
import { MENU } from "../data/content";
import type { MenuItem } from "../data/content";
import { useLocalStorage } from "../hooks/useLocalStorage";

export type CartItem = MenuItem & { qty: number };
export type User = { name: string; email: string };
export type Order = { id: string; items: CartItem[]; total: number; day: string; time: string; placedAt: string };
export type Reservation = { ref: string; date: string; time: string; party: number; occasion: string };

type AppState = {
  cart: CartItem[];
  addToCart: (item: MenuItem, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  user: User | null;
  signup: (name: string, email: string) => void;
  login: (email: string) => boolean;
  logout: () => void;
  orders: Order[];
  placeOrder: (order: Order) => void;
  reservations: Reservation[];
  addReservation: (res: Reservation) => void;
  stamps: number;
  toast: string | null;
  showToast: (msg: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
};

const AppCtx = createContext<AppState | null>(null);

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

// NOTE: This is a front-end mockup on purpose — no backend, no real database,
// no real payment gateway. Everything below lives in React state only, which
// means a page refresh resets cart/login/orders. That's expected, not a bug.
// Swap the functions in this file for real API calls when a backend exists.
export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [stamps, setStamps] = useState(3); // seeded demo progress
  const [toast, setToast] = useState<string | null>(null);
  const [mockAccounts, setMockAccounts] = useState<User[]>([{ name: "Demo Guest", email: "demo@doughed.co.za" }]);
  const [favorites, setFavorites] = useLocalStorage<string[]>("doughed:favorites", []);

  function toggleFavorite(id: string) {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  function addToCart(item: MenuItem, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + qty } : p));
      return [...prev, { ...item, qty }];
    });
    showToast(`Added to your order — ${item.name} ×${qty}`);
  }
  function updateQty(id: string, qty: number) {
    setCart((prev) => (qty <= 0 ? prev.filter((p) => p.id !== id) : prev.map((p) => (p.id === id ? { ...p, qty } : p))));
  }
  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }
  function clearCart() {
    setCart([]);
  }

  function signup(name: string, email: string) {
    setMockAccounts((prev) => (prev.find((a) => a.email === email) ? prev : [...prev, { name, email }]));
    setUser({ name, email });
  }
  function login(email: string) {
    const acc = mockAccounts.find((a) => a.email.toLowerCase() === email.toLowerCase());
    if (acc) {
      setUser(acc);
      return true;
    }
    return false;
  }
  function logout() {
    setUser(null);
  }

  function placeOrder(order: Order) {
    setOrders((prev) => [order, ...prev]);
    const pizzaIds = new Set(MENU.Pizza.map((p) => p.id));
    const pizzaCount = order.items.filter((i) => pizzaIds.has(i.id)).reduce((a, i) => a + i.qty, 0);
    if (pizzaCount > 0) setStamps((s) => Math.min(8, s + pizzaCount));
    clearCart();
  }
  function addReservation(res: Reservation) {
    setReservations((prev) => [res, ...prev]);
  }

  const value: AppState = {
    cart, addToCart, updateQty, removeFromCart, clearCart,
    user, signup, login, logout,
    orders, placeOrder,
    reservations, addReservation,
    stamps, toast, showToast,
    favorites, toggleFavorite,
  };

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
