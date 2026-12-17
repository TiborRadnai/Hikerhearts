"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/journal", label: "Journal" },
  { href: "/hiking", label: "Hiking" },
  { href: "/city-walks", label: "City Walks" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
];

function NavbarContent({ pathname }: { pathname: string | null }) {
  return (
    <header className="w-full pt-7 pb-5 px-6 sm:px-10 lg:px-16 xl:px-24">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 border-b border-ink/8 pb-5">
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
          className="mt-1 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-2 border-t border-ink/6 w-full max-w-3xl"
        >
          {navLinks.map((item) => {
            const isActive =
              pathname === null
                ? false
                : item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative text-[11px] uppercase tracking-[0.22em] transition-colors duration-200 py-1 ${
                  isActive ? "text-ink" : "text-ink/75 hover:text-ink"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`block h-px bg-sage-dark transition-all duration-300 ease-out ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function NavbarWithPathname() {
  const pathname = usePathname();
  return <NavbarContent pathname={pathname} />;
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarContent pathname={null} />}>
      <NavbarWithPathname />
    </Suspense>
  );
}