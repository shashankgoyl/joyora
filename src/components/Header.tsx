import Link from "next/link";
import Logo from "./Logo";
import BuyButton from "./BuyButton";
import { nav } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-deep/90 text-white backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-glow focus:px-3 focus:py-1 focus:text-night">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="Joyora home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="font-medium text-white/85 hover:text-glow">
              {n.label}
            </Link>
          ))}
          <BuyButton size="sm" />
        </nav>
        <details className="group relative md:hidden">
          <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-white/25 px-4 font-medium [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 top-12 w-60 rounded-2xl bg-dusk p-3 shadow-2xl">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-xl px-3 py-2.5 text-lg hover:bg-white/10">
                {n.label}
              </Link>
            ))}
            <BuyButton size="sm" className="mt-2 w-full" />
          </nav>
        </details>
      </div>
    </header>
  );
}
