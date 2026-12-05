import Link from "next/link";
import Logo from "./Logo";
import { site, storeUrl, telUrl, whatsappUrl } from "@/lib/site";
import { categories, usedCategories } from "@/lib/products";

export default function Footer() {
  const wa = whatsappUrl();
  return (
    <footer className="bg-night text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo size="lg" />
          <p className="mt-3 max-w-sm">{site.tagline}. Packed in {site.city}, delivered across India through Meesho.</p>
          <a href={storeUrl()} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-glow underline underline-offset-4">
            Visit Joyora on Meesho
          </a>
        </div>
        <div>
          <h2 className="font-display text-lg text-white">Shop</h2>
          <ul className="mt-3 space-y-2">
            {usedCategories().map((c) => (
              <li key={c}><Link href={`/category/${c}`} className="hover:text-glow">{categories[c].name}</Link></li>
            ))}
            <li><Link href="/occasions" className="hover:text-glow">Shop by occasion</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg text-white">Joyora</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/about" className="hover:text-glow">About us</Link></li>
            <li><Link href="/faq" className="hover:text-glow">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-glow">Contact</Link></li>
            {site.phone && <li><a href={telUrl()} className="hover:text-glow">Call {site.phone}</a></li>}
            {site.mapUrl && <li><a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-glow">Find us on Google Maps</a></li>}
            {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-glow">Instagram</a></li>}
            {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-glow">WhatsApp</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}{site.gstin ? `. GSTIN ${site.gstin}` : ""}</p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
