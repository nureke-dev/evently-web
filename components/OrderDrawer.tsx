"use client";

import Image from "next/image";
import Link from "next/link";
import { useOrder } from "@/lib/order";
import { formatPrice, formatDate } from "@/lib/format";

export default function OrderDrawer() {
  const {
    isOpen,
    closeOrder,
    detailedItems,
    subtotal,
    updateQuantity,
    removeItem,
    count,
  } = useOrder();

  return (
    <>
      <div
        onClick={closeOrder}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-display text-xl font-bold">
            Your tickets {count > 0 && `(${count})`}
          </h2>
          <button
            onClick={closeOrder}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-surface-2"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-muted">No tickets selected yet.</p>
            <Link
              href="/events"
              onClick={closeOrder}
              className="rounded-full gradient-bg px-6 py-2.5 text-sm font-semibold text-white"
            >
              Explore events
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-4">
                {detailedItems.map((item) => (
                  <li
                    key={`${item.eventId}-${item.tier}`}
                    className="flex gap-4 rounded-xl border border-border bg-surface-2 p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={item.event.image}
                        alt={item.event.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <p className="text-sm font-semibold leading-snug">
                          {item.event.title}
                        </p>
                        <span className="text-sm font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                      <span className="mt-0.5 text-xs text-muted">
                        {item.tier} · {formatDate(item.event.date)}
                      </span>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-border">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.eventId,
                                item.tier,
                                item.quantity - 1,
                              )
                            }
                            aria-label="Decrease"
                            className="px-2.5 py-1 text-muted transition-colors hover:text-foreground"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.eventId,
                                item.tier,
                                item.quantity + 1,
                              )
                            }
                            aria-label="Increase"
                            className="px-2.5 py-1 text-muted transition-colors hover:text-foreground"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.eventId, item.tier)}
                          className="text-xs text-muted transition-colors hover:text-accent-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border px-6 py-5">
              <div className="flex items-center justify-between text-sm text-muted">
                <span>Subtotal</span>
                <span className="text-base font-bold text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Booking fees calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={closeOrder}
                className="mt-4 block rounded-full gradient-bg py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
