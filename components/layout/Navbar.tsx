import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/hiking", label: "Hiking" },
  { href: "/city-walks", label: "City Walks" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="w-full pt-7 pb-5 px-6 sm:px-10 lg:px-16 xl:px-24">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 border-b border-ink/[0.08] pb-5">
        <span className="text-[10px] uppercase tracking-[0.32em] text-sage-dark font-medium">
          The Travel &amp; Trail Journal
        </span>

        <Link
          href="/"
          className="font-editorial italic text-5xl sm:text-6xl lg:text-[68px] leading-[0.95] text-ink tracking-[-0.02em] hover:text-sage-dark transition-colors duration-300"
        >
          HikerHearts
        </Link>

        <nav
          aria-label="Primary navigation"
          className="mt-1 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-2 border-t border-ink/[0.06] w-full max-w-2xl"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative text-[11px] uppercase tracking-[0.22em] text-ink/75 hover:text-ink transition-colors duration-200 py-1"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="block h-px w-0 bg-sage-dark transition-all duration-300 ease-out group-hover:w-full"
              />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}