import EventsExplorer from "@/components/EventsExplorer";
import { categories, type Category } from "@/lib/events";

export const metadata = {
  title: "Explore events — Evently",
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory =
    category && categories.includes(category as Category)
      ? (category as Category)
      : undefined;

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <header className="mb-8">
        <p className="text-sm font-medium text-accent">What&apos;s on</p>
        <h1 className="mt-1 font-display text-4xl font-bold sm:text-5xl">
          Explore events
        </h1>
        <p className="mt-3 max-w-lg text-muted">
          Search by name or filter by category to find your next experience.
        </p>
      </header>

      <EventsExplorer initialCategory={initialCategory} />
    </div>
  );
}
