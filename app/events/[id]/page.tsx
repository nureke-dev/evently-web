import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EventCard from "@/components/EventCard";
import TicketSelector from "@/components/TicketSelector";
import { formatDate, formatTime, formatPrice } from "@/lib/format";
import { events, getEvent, relatedEvents, priceFrom } from "@/lib/events";

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = getEvent(id);
  return {
    title: event ? `${event.title} — Evently` : "Not found — Evently",
  };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = getEvent(id);
  if (!event) notFound();

  const related = relatedEvents(event);

  return (
    <div>
      {/* Banner */}
      <div className="relative h-72 w-full overflow-hidden sm:h-96">
        <Image
          src={event.image}
          alt={event.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
            <Link
              href="/events"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              ← Back to events
            </Link>
            <span className="mt-3 block text-sm font-medium text-accent">
              {event.category}
            </span>
            <h1 className="mt-1 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
              {event.title}
            </h1>
            <p className="mt-2 text-muted">Presented by {event.host}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_380px]">
        {/* Details */}
        <div>
          <div className="grid gap-4 sm:grid-cols-3">
            <InfoCard
              label="Date"
              value={formatDate(event.date)}
              sub={`Doors ${formatTime(event.date)}`}
            />
            <InfoCard label="Venue" value={event.venue} sub={event.city} />
            <InfoCard
              label="Tickets from"
              value={formatPrice(priceFrom(event))}
              sub={event.soldOut ? "Sold out" : "Available now"}
            />
          </div>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">About this event</h2>
            <p className="mt-3 leading-7 text-muted">{event.description}</p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">Lineup</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {event.lineup.map((act) => (
                <li
                  key={act}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm"
                >
                  {act}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">Good to know</h2>
            <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
              <Perk label="Mobile tickets with QR entry" />
              <Perk label="Free cancellation up to 48h before" />
              <Perk label="All ages unless noted" />
              <Perk label="Secure, simulated checkout" />
            </ul>
          </section>
        </div>

        {/* Sticky ticket panel */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <TicketSelector event={event} />
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          You might also like
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>
    </div>
  );
}

function InfoCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 font-display font-bold">{value}</p>
      <p className="text-xs text-muted">{sub}</p>
    </div>
  );
}

function Perk({ label }: { label: string }) {
  return (
    <li className="flex items-center gap-2">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="h-4 w-4 text-accent"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m4.5 12.75 6 6 9-13.5"
        />
      </svg>
      {label}
    </li>
  );
}
