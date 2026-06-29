import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg text-sm font-bold text-white">
                E
              </span>
              <span className="font-display text-xl font-bold">Evently</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
              Discover what&apos;s happening near you and book tickets in
              seconds. Live music, talks, sports and more.
            </p>
          </div>

          <FooterColumn
            title="Explore"
            links={[
              { label: "All events", href: "/events" },
              { label: "Music", href: "/events?category=Music" },
              { label: "Tech", href: "/events?category=Tech" },
              { label: "Festivals", href: "/events?category=Festival" },
            ]}
          />
          <FooterColumn
            title="Company"
            links={[
              { label: "About", href: "/" },
              { label: "For organizers", href: "/" },
              { label: "Careers", href: "/" },
              { label: "Press", href: "/" },
            ]}
          />
          <FooterColumn
            title="Support"
            links={[
              { label: "Help center", href: "/" },
              { label: "Refunds", href: "/" },
              { label: "Terms", href: "/" },
              { label: "Contact", href: "/" },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} Evently. A portfolio project —
              tickets are simulated.
            </p>
            <p>
              Developed by{" "}
              <span className="font-medium text-foreground">
                Nurbek Bakytbay
              </span>
            </p>
          </div>

          <a
            href="https://www.instagram.com/nbs.nur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-medium text-foreground transition-colors hover:border-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-4 w-4"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            @nbs.nur
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2.5 text-sm text-muted">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
