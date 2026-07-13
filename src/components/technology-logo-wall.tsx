import type { TechnologyLogo } from "@/data/site";

function logoSrc(slug: string) {
  return `https://cdn.simpleicons.org/${slug}`;
}

export function TechnologyLogoWall({ items, compact = false }: { items: TechnologyLogo[]; compact?: boolean }) {
  return (
    <div className={`grid gap-4 ${compact ? "grid-cols-2 md:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {items.map((item, index) => (
        <article
          className="group rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          key={`${item.name}-${index}`}
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-slate-50 ring-1 ring-slate-100 transition duration-300 group-hover:bg-white">
            <img
              src={logoSrc(item.slug)}
              alt={`${item.name} logo`}
              className="h-10 w-10 object-contain opacity-75 grayscale transition duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
              loading="lazy"
            />
          </div>
          <h3 className="mt-4 font-display text-base font-bold text-navy">{item.name}</h3>
          {!compact && <p className="mt-2 text-xs leading-5 text-slate-500">{item.description}</p>}
        </article>
      ))}
    </div>
  );
}
