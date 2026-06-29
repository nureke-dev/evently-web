import Image from "next/image";
import Link from "next/link";
import { formatDayMonth, formatPrice } from "@/lib/format";
import { priceFrom, type EventItem } from "@/lib/events";

export default function EventCard({ event }: { event: EventItem }) {
  const { day, month } = formatDayMonth(event.date);

  return (
    <Link
      href={`/events/${event.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/60"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-background/85 px-3 py-1.5 backdrop-blur-sm">
          <span className="font-display text-lg font-bold leading-none">
            {day}
          </span>
          <span className="text-[10px] font-semibold tracking-wide text-muted">
            {month}
          </span>
        </div>

        {event.trending && !event.soldOut && (
          <span className="absolute right-3 top-3 rounded-full gradient-bg px-2.5 py-1 text-[11px] font-semibold text-white">
            🔥 Trending
          </span>
        )}
        {event.soldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-semibold text-muted backdrop-blur-sm">
            Sold out
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium text-accent">
          {event.category}
        </span>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-accent">
          {event.title}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            className="h-3.5 w-3.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
          {event.venue}, {event.city}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm text-muted">
            From{" "}
            <span className="font-semibold text-foreground">
              {formatPrice(priceFrom(event))}
            </span>
          </span>
          <span className="text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
