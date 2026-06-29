"use client";

import Link from "next/link";
import { useOrder } from "@/lib/order";

export default function Navbar() {
  const { count, openOrder } = useOrder();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg text-sm font-bold text-white">
            E
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Evently
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <Link href="/events" className="transition-colors hover:text-foreground">
            Explore
          </Link>
          <Link
            href="/events?category=Music"
            className="transition-colors hover:text-foreground"
          >
            Music
          </Link>
          <Link
            href="/events?category=Tech"
            className="transition-colors hover:text-foreground"
          >
            Tech
          </Link>
          <Link
            href="/events?category=Sports"
            className="transition-colors hover:text-foreground"
          >
            Sports
          </Link>
        </nav>

        <button
          onClick={openOrder}
          className="relative flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 0 0 0 4v6a2 2 0 0 0 0 4h14a2 2 0 0 0 0-4V9a2 2 0 0 0 0-4H5Z"
            />
          </svg>
          Tickets
          {count > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full gradient-bg px-1 text-[11px] font-semibold text-white">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
