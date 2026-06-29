"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useOrder } from "@/lib/order";
import { formatPrice, formatDate, formatTime } from "@/lib/format";
import FauxQR from "@/components/FauxQR";

const FEE_RATE = 0.1;

export default function CheckoutPage() {
  const { detailedItems, subtotal, clear } = useOrder();
  const [confirmed, setConfirmed] = useState(false);
  const [order, setOrder] = useState<typeof detailedItems>([]);
  const [ref] = useState(
    "EVTLY-" + Math.floor(100000 + Math.random() * 900000),
  );

  const fees = Math.round(subtotal * FEE_RATE);
  const total = subtotal + fees;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOrder(detailedItems);
    clear();
    setConfirmed(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Confirmation — show issued tickets with QR codes.
  if (confirmed) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full gradient-bg">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth={2.5}
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold">
            You&apos;re going! 🎉
          </h1>
          <p className="mt-3 text-muted">
            Order{" "}
            <span className="font-medium text-foreground">{ref}</span> is
            confirmed. Your tickets are below — show the QR at the door.
          </p>
          <p className="mt-1 text-sm text-muted">
            (Portfolio demo — no payment was taken.)
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {order.flatMap((item) =>
            Array.from({ length: item.quantity }).map((_, i) => (
              <div
                key={`${item.eventId}-${item.tier}-${i}`}
                className="flex items-center gap-5 overflow-hidden rounded-2xl border border-border bg-surface p-4"
              >
                <div className="relative hidden h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:block">
                  <Image
                    src={item.event.image}
                    alt={item.event.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-display text-lg font-semibold leading-snug">
                    {item.event.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {formatDate(item.event.date)} · {formatTime(item.event.date)}
                  </p>
                  <p className="text-sm text-muted">
                    {item.event.venue}, {item.event.city}
                  </p>
                  <span className="mt-2 inline-block rounded-full gradient-bg px-2.5 py-0.5 text-xs font-semibold text-white">
                    {item.tier} · #{i + 1}
                  </span>
                </div>
                <div className="shrink-0 rounded-xl bg-white p-2">
                  <FauxQR
                    seed={`${ref}-${item.eventId}-${item.tier}-${i}`}
                    size={84}
                  />
                </div>
              </div>
            )),
          )}
        </div>

        <Link
          href="/events"
          className="mt-10 block rounded-full gradient-bg py-3.5 text-center font-semibold text-white transition-opacity hover:opacity-90"
        >
          Discover more events
        </Link>
      </div>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-32 text-center sm:px-8">
        <h1 className="font-display text-4xl font-bold">No tickets selected</h1>
        <p className="mt-3 text-muted">Add some tickets to check out.</p>
        <Link
          href="/events"
          className="mt-8 rounded-full gradient-bg px-7 py-3.5 font-semibold text-white"
        >
          Explore events
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <h1 className="font-display text-4xl font-bold sm:text-5xl">Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]"
      >
        <div className="space-y-8">
          <Fieldset legend="Your details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="First name" placeholder="Aida" />
              <Input label="Last name" placeholder="Nurlanqyzy" />
            </div>
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Input label="Phone" placeholder="+7 700 000 00 00" />
          </Fieldset>

          <Fieldset legend="Payment">
            <Input label="Card number" placeholder="4242 4242 4242 4242" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Expiry" placeholder="12 / 28" />
              <Input label="CVC" placeholder="123" />
            </div>
            <p className="text-xs text-muted">
              🔒 Demo checkout — no real card is charged.
            </p>
          </Fieldset>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {detailedItems.map((item) => (
              <li
                key={`${item.eventId}-${item.tier}`}
                className="flex gap-3"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.event.image}
                    alt={item.event.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full gradient-bg px-1 text-[11px] font-semibold text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex flex-1 justify-between gap-2">
                  <span className="text-sm leading-snug">
                    {item.event.title}
                    <span className="block text-xs text-muted">
                      {item.tier}
                    </span>
                  </span>
                  <span className="text-sm font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Booking fees</dt>
              <dd>{formatPrice(fees)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="mt-6 w-full rounded-full gradient-bg py-3.5 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Pay {formatPrice(total)}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="font-display text-xl font-bold">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Input({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        required
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}
