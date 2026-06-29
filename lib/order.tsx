"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { events, type EventItem } from "./events";

export type OrderItem = {
  eventId: string;
  tier: string;
  price: number;
  quantity: number;
};

export type DetailedOrderItem = OrderItem & { event: EventItem };

type OrderContextValue = {
  items: OrderItem[];
  detailedItems: DetailedOrderItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addTicket: (eventId: string, tier: string, price: number, qty?: number) => void;
  updateQuantity: (eventId: string, tier: string, qty: number) => void;
  removeItem: (eventId: string, tier: string) => void;
  clear: () => void;
  openOrder: () => void;
  closeOrder: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);
const STORAGE_KEY = "evently-order";
const key = (eventId: string, tier: string) => `${eventId}::${tier}`;

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addTicket = (
    eventId: string,
    tier: string,
    price: number,
    qty = 1,
  ) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => key(i.eventId, i.tier) === key(eventId, tier),
      );
      if (existing) {
        return prev.map((i) =>
          key(i.eventId, i.tier) === key(eventId, tier)
            ? { ...i, quantity: i.quantity + qty }
            : i,
        );
      }
      return [...prev, { eventId, tier, price, quantity: qty }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (eventId: string, tier: string, qty: number) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => key(i.eventId, i.tier) !== key(eventId, tier))
        : prev.map((i) =>
            key(i.eventId, i.tier) === key(eventId, tier)
              ? { ...i, quantity: qty }
              : i,
          ),
    );

  const removeItem = (eventId: string, tier: string) =>
    setItems((prev) =>
      prev.filter((i) => key(i.eventId, i.tier) !== key(eventId, tier)),
    );

  const clear = () => setItems([]);

  const detailedItems = useMemo(
    () =>
      items
        .map((item) => {
          const event = events.find((e) => e.id === item.eventId);
          return event ? { ...item, event } : null;
        })
        .filter((x): x is DetailedOrderItem => x !== null),
    [items],
  );

  const count = useMemo(
    () => items.reduce((s, i) => s + i.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items],
  );

  const value: OrderContextValue = {
    items,
    detailedItems,
    count,
    subtotal,
    isOpen,
    addTicket,
    updateQuantity,
    removeItem,
    clear,
    openOrder: () => setIsOpen(true),
    closeOrder: () => setIsOpen(false),
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used within an OrderProvider");
  return ctx;
}
