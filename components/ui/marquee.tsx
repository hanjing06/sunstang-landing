/**
 * Endless horizontal ticker. The list is rendered twice so the loop is
 * seamless; the copy is hidden from assistive tech. Under reduced motion
 * it stops and wraps (see .marquee-* in globals.css).
 */
export default function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (dup: boolean) => (
    <ul aria-hidden={dup || undefined} className={`flex shrink-0 items-center ${dup ? "marquee-dup" : ""}`}>
      {items.map((item) => (
        <li key={item} className="display flex items-center whitespace-nowrap px-6 text-5xl md:text-7xl">
          {item}
          <span aria-hidden="true" className="ms-12 inline-block h-3 w-3 bg-current" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden" role="region" aria-label={label}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
