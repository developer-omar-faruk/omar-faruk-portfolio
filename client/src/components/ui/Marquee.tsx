/**
 * Scrolling strip — AW Media's client-name marquee pattern.
 * Omar has no client list to show, so this scrolls his real stack
 * instead. Two identical halves loop seamlessly; duplicated half is
 * aria-hidden.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="border-y border-line bg-ink py-4" aria-label={label}>
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
          {doubled.map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= items.length}
              className="flex items-center gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.18em] text-muted"
            >
              {t} <span aria-hidden="true" className="text-pink">●</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
