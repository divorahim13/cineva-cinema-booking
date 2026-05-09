import { Instagram, MessageCircle, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-[#08090f]">
      <div className="container-cineva grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 py-14">
        <div>
          <h2 className="text-2xl font-extrabold text-text">Cineva</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Platform pemesanan tiket bioskop premium untuk memilih film, jadwal, kursi, snack, dan e-ticket dalam satu alur yang tenang.
          </p>
          <div className="mt-6 flex gap-3 text-muted">
            <Instagram size={18} />
            <Twitter size={18} />
            <MessageCircle size={18} />
          </div>
        </div>
        <div>
          <h3 className="font-bold">Cineva</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>Tentang Cineva</li>
            <li>Bantuan</li>
            <li>Syarat & Ketentuan</li>
            <li>Kebijakan Privasi</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold">Customer Support</h3>
          <p className="mt-4 text-sm text-muted">support@cineva.id</p>
          <p className="mt-2 text-sm text-muted">0800-140-2638</p>
        </div>
        <div>
          <h3 className="font-bold">Aplikasi Cineva</h3>
          <div className="mt-4 rounded-2xl border border-border bg-surface p-4 text-sm text-muted">Segera hadir di App Store dan Google Play.</div>
        </div>
      </div>
      <div className="container-cineva border-t border-border py-6 text-sm text-muted">© 2026 Cineva. Semua hak cipta dilindungi.</div>
    </footer>
  );
}
