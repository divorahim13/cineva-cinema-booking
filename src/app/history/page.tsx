import { Download, Headphones, Search, Ticket } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { bookingHistory, selectedBooking } from "@/data/bookings";
import { formatRupiah } from "@/lib/format";

export default function HistoryPage() {
  return (
    <main className="container-cineva py-14">
      <div className="grid grid-cols-[290px_1fr] gap-8">
        <aside className="space-y-6">
          <Card>
            <div className="grid h-20 w-20 place-items-center rounded-full bg-gold text-2xl font-extrabold text-bg">DP</div>
            <h2 className="mt-5 text-xl font-extrabold">Dimas Pratama</h2>
            <p className="mt-1 text-sm text-muted">dimas@email.com</p>
            <nav className="mt-7 space-y-2">
              {["Tiket Saya", "Riwayat", "Promo Saya", "Pengaturan Akun", "Bantuan"].map((item, index) => (
                <button key={item} className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-bold ${index === 0 ? "bg-gold text-bg" : "text-muted hover:bg-elevated hover:text-text"}`}>{item}</button>
              ))}
            </nav>
          </Card>
          <Card>
            <h3 className="text-xl font-extrabold">Promo Tersedia</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p><span className="font-bold text-gold">CINEVA30</span> — Diskon 30%</p>
              <p><span className="font-bold text-gold">SNACKHEMAT</span> — Hemat snack Rp20.000</p>
            </div>
            <Button variant="secondary" className="mt-5 w-full">Lihat Semua Promo</Button>
          </Card>
          <Card>
            <Headphones className="text-gold" />
            <h3 className="mt-4 text-xl font-extrabold">Butuh Bantuan?</h3>
            <p className="mt-2 text-sm text-muted">Tim Cineva siap membantu kendala tiket dan pembayaran.</p>
            <Button variant="secondary" className="mt-5 w-full">Hubungi Bantuan</Button>
          </Card>
        </aside>

        <section>
          <h1 className="text-5xl font-extrabold">Riwayat Pemesanan</h1>
          <p className="mt-4 text-lg text-muted">Kelola tiket aktif dan lihat riwayat transaksi nontonmu.</p>

          <Card className="mt-8 bg-gradient-to-br from-elevated to-surface">
            <div className="flex items-start justify-between">
              <div className="flex gap-5">
                <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gold/15 text-gold">
                  <Ticket size={32} />
                </div>
                <div>
                  <Badge variant="success">Berhasil</Badge>
                  <h2 className="mt-3 text-2xl font-extrabold">Operasi Garuda</h2>
                  <p className="mt-2 text-muted">{selectedBooking.cinema} • {selectedBooking.date} • {selectedBooking.time}</p>
                  <p className="mt-2 text-sm text-muted">Studio 4 • Kursi E7, E8</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button href="/booking/success">Lihat Tiket</Button>
                <Button variant="secondary"><Download size={17} /> Unduh</Button>
              </div>
            </div>
          </Card>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-3">{["Semua", "Berhasil", "Selesai", "Dibatalkan"].map((tab, index) => <Badge key={tab} variant={index === 0 ? "gold" : "default"}>{tab}</Badge>)}</div>
            <label className="flex h-12 w-[360px] items-center gap-3 rounded-2xl border border-border bg-surface px-4 text-muted">
              <Search size={18} />
              <input className="w-full bg-transparent text-sm outline-none" placeholder="Cari judul film atau booking ID" />
            </label>
          </div>

          <div className="mt-6 space-y-4">
            {bookingHistory.map((booking) => (
              <Card key={booking.bookingId} className="p-5">
                <div className="grid grid-cols-[1fr_160px_150px] items-center gap-6">
                  <div>
                    <h3 className="text-xl font-bold">{booking.movie}</h3>
                    <p className="mt-2 text-sm text-muted">{booking.bookingId} • {booking.date} • {booking.cinema}</p>
                    <p className="mt-1 text-sm text-muted">Kursi {booking.seats}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted">Total</p>
                    <p className="mt-1 font-extrabold text-gold">{formatRupiah(booking.total)}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={booking.status === "Dibatalkan" ? "error" : "success"}>{booking.status}</Badge>
                    <Button variant="secondary" className="mt-3 w-full">{booking.status === "Dibatalkan" ? "Lihat Detail" : "Pesan Lagi"}</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
