import Image from "next/image";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import { events, categories, priceFrom } from "@/lib/events";
import { formatDate, formatPrice } from "@/lib/format";

const categoryEmoji: Record<string, string> = {
  Music: "🎵",
  Festival: "🎪",
  Tech: "💻",
  Sports: "🏟️",
  Arts: "🎨",
  Comedy: "🎤",
  Food: "🍽️",
};

export default function Home() {
  const hero = events.find((e) => e.id === "summer-soundwave")!;
  const featured = events.filter((e) => e.featured).slice(0, 3);
  const trending = events.filter((e) => e.trending).slice(0, 3);
  const upcoming = [...events]
    .sort((a, b) => +new Date(a.date) - +new Date(b.date))
    .slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />
        </div>

        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-muted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full gradient-bg" />
              {events.length} events live this season
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              Find your next <span className="gradient-text">night out.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-7 text-muted">
              Concerts, festivals, talks and games — discover what&apos;s
              happening near you and book tickets in seconds.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="rounded-full gradient-bg px-7 py-3.5 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore events
              </Link>
              <Link
                href={`/events/${hero.id}`}
                className="rounded-full border border-border bg-surface/60 px-7 py-3.5 font-semibold backdrop-blur-sm transition-colors hover:border-accent"
              >
                Featured: {hero.title.split(":")[0]}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/events?category=${category}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent"
            >
              <span>{categoryEmoji[category]}</span>
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <Section eyebrow="Hand-picked" title="Featured events" events={featured} />

      {/* Spotlight banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href={`/events/${trending[0]?.id ?? events[0].id}`}
          className="group relative flex min-h-72 items-end overflow-hidden rounded-3xl border border-border"
        >
          <Image
            src={(trending[0] ?? events[0]).image}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="relative z-10 p-8 sm:p-12">
            <span className="rounded-full gradient-bg px-3 py-1 text-xs font-semibold text-white">
              🔥 Trending now
            </span>
            <h2 className="mt-3 max-w-lg font-display text-3xl font-bold sm:text-4xl">
              {(trending[0] ?? events[0]).title}
            </h2>
            <p className="mt-2 text-muted">
              {formatDate((trending[0] ?? events[0]).date)} ·{" "}
              {(trending[0] ?? events[0]).venue} · From{" "}
              {formatPrice(priceFrom(trending[0] ?? events[0]))}
            </p>
          </div>
        </Link>
      </section>

      {/* Upcoming */}
      <Section eyebrow="Don't miss out" title="Upcoming" events={upcoming} />

      <div className="h-8" />
    </div>
  );
}

function Section({
  eyebrow,
  title,
  events,
}: {
  eyebrow: string;
  title: string;
  events: typeof import("@/lib/events").events;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-accent">{eyebrow}</p>
          <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
        </div>
        <Link
          href="/events"
          className="hidden text-sm font-medium text-muted transition-colors hover:text-foreground sm:block"
        >
          See all →
        </Link>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
