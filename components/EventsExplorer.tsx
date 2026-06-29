"use client";

import { useState } from "react";
import EventCard from "@/components/EventCard";
import { events, categories, type Category } from "@/lib/events";

type Filter = "All" | Category;

export default function EventsExplorer({
  initialCategory,
}: {
  initialCategory?: Category;
}) {
  const [filter, setFilter] = useState<Filter>(initialCategory ?? "All");
  const [query, setQuery] = useState("");

  const filtered = events
    .filter((e) => (filter === "All" ? true : e.category === filter))
    .filter((e) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        e.title.toLowerCase().includes(q) ||
        e.host.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));

  const chips: Filter[] = ["All", ...categories];

  return (
    <div>
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
          />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search events, artists, venues…"
          className="w-full rounded-full border border-border bg-surface py-3 pl-12 pr-4 text-sm outline-none transition-colors focus:border-accent"
        />
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {chips.map((chip) => (
          <button
            key={chip}
            onClick={() => setFilter(chip)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === chip
                ? "border-transparent gradient-bg font-semibold text-white"
                : "border-border text-muted hover:border-accent hover:text-foreground"
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted">
        {filtered.length} {filtered.length === 1 ? "event" : "events"}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-muted">
          No events match your search.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
