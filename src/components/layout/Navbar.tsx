import Link from "next/link";
import { MapPin, Search, Ticket } from "lucide-react";
import { Button } from "@/components/ui/Button";

const nav = [
  ["Beranda", "/"],
  ["Film", "/movies"],
  ["Bioskop", "/booking/showtime"],
  ["Promo", "/#promo"],
  ["Riwayat", "/history"]
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-bg/75 backdrop-blur-2xl">
      <nav className="container-cineva flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gold text-bg shadow-gold">
            <Ticket size={20} />
          </span>
          <span className="text-2xl font-extrabold tracking-tight">Cineva</span>
        </Link>
        <div className="flex items-center gap-7 text-sm font-semibold text-muted">
          {nav.map(([label, href]) => (
            <Link key={label} className="transition hover:text-text" href={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="grid h-11 w-11 place-items-center rounded-[14px] border border-border bg-elevated text-muted hover:text-text" aria-label="Cari film">
            <Search size={18} />
          </button>
          <button className="flex h-11 items-center gap-2 rounded-[14px] border border-border bg-elevated px-4 text-sm font-bold text-text">
            <MapPin size={16} className="text-gold" /> Jakarta
          </button>
          <Button variant="secondary" href="/history">Masuk</Button>
          <Button href="/booking/showtime">Pesan Tiket</Button>
        </div>
      </nav>
    </header>
  );
}
