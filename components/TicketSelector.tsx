"use client";

import { useState } from "react";
import { useOrder } from "@/lib/order";
import { formatPrice } from "@/lib/format";
import type { EventItem } from "@/lib/events";

export default function TicketSelector({ event }: { event: EventItem }) {
  const { addTicket, openOrder } = useOrder();
  const [tier, setTier] = useState(event.tiers[0].name);
  const [qty, setQty] = useState(1);

  const selected = event.tiers.find((t) => t.name === tier) ?? event.tiers[0];

  if (event.soldOut) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-center">
        <p className="font-display text-lg font-semibold">Sold out</p>
        <p className="mt-1 text-sm text-muted">
          This event is fully booked. Check back for returns.
        </p>
        <button
          disabled
          className="mt-4 w-full cursor-not-allowed rounded-full bg-surface-2 py-3 font-semibold text-muted"
        >
          Unavailable
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <p className="text-sm font-medium text-muted">Select a ticket</p>

      <div className="mt-3 space-y-2.5">
        {event.tiers.map((t) => {
          const active = t.name === tier;
          return (
            <button
              key={t.name}
              onClick={() => setTier(t.name)}
              className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? "border-accent bg-accent/10"
                  : "border-border hover:border-border/80 hover:bg-surface-2"
              }`}
            >
              <span>
                <span className="block text-sm font-semibold">{t.name}</span>
                <span className="block text-xs text-muted">{t.perk}</span>
              </span>
              <span className="font-display font-bold">
                {formatPrice(t.price)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm text-muted">Quantity</span>
        <div className="flex items-center rounded-full border border-border">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="px-4 py-2 text-muted transition-colors hover:text-foreground"
          >
            −
          </button>
          <span className="w-8 text-center font-medium">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            aria-label="Increase quantity"
            className="px-4 py-2 text-muted transition-colors hover:text-foreground"
          >
            +
          </button>
        </div>
      </div>

      <button
        onClick={() => addTicket(event.id, selected.name, selected.price, qty)}
        className="mt-5 w-full rounded-full gradient-bg py-3.5 font-semibold text-white transition-opacity hover:opacity-90"
      >
        Add {qty > 1 ? `${qty} tickets` : "ticket"} ·{" "}
        {formatPrice(selected.price * qty)}
      </button>
      <button
        onClick={openOrder}
        className="mt-2 w-full py-2 text-center text-sm text-muted transition-colors hover:text-foreground"
      >
        View your tickets
      </button>
    </div>
  );
}
