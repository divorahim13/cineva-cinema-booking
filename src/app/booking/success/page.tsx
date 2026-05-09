import { CheckCircle2, Download, Mail, QrCode } from "lucide-react";
import { BookingStepper } from "@/components/layout/BookingStepper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Poster } from "@/components/movie/Poster";
import { selectedBooking } from "@/data/bookings";
import { movies } from "@/data/movies";
import { formatRupiah } from "@/lib/format";

export default function SuccessPage() {
  const movie = movies[0];
  return (
    <main className="container-cineva py-10">
      <BookingStepper active={4} />
      <section className="mt-10 text-center">
        <CheckCircle2 className="mx-auto text-success" size={58} />
        <h1 className="mt-5 text-5xl font-extrabold">Pembayaran Berhasil</h1>
        <p className="mt-3 text-muted">Tiketmu sudah siap. Tunjukkan QR code ini saat memasuki studio.</p>
        <p className="mt-4 text-2xl font-extrabold text-gold">{formatRupiah(253000)}</p>
      </section>

      <section className="mt-10 grid grid-cols-[1fr_360px] gap-8">
        <Card className="overflow-hidden p-0">
          <div className="grid grid-cols-[280px_1fr_260px]">
            <div className="border-r border-dashed border-border p-8">
              <Poster title={movie.title} tone={movie.tone} className="w-full rounded-2xl" />
            </div>
            <div className="p-8">
              <Badge variant="success">Berhasil</Badge>
              <h2 className="mt-5 text-3xl font-extrabold">E-Ticket Cineva</h2>
              <div className="mt-7 grid grid-cols-2 gap-5 text-sm">
                {[
                  ["Booking ID", selectedBooking.bookingId],
                  ["Movie", selectedBooking.movie],
                  ["Cinema", selectedBooking.cinema],
                  ["Date", selectedBooking.date],
                  ["Time", selectedBooking.time],
                  ["Studio", selectedBooking.studio],
                  ["Format", selectedBooking.format],
                  ["Seats", "E7, E8"],
                  ["Ticket holder", selectedBooking.user],
                  ["Status", "Berhasil"]
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-muted">{label}</p>
                    <p className="mt-1 font-bold">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center border-l border-dashed border-border bg-bg p-8">
              <div className="grid h-44 w-44 place-items-center rounded-3xl border border-border bg-white text-bg">
                <QrCode size={118} />
              </div>
              <p className="mt-5 text-center text-sm leading-6 text-muted">Tunjukkan QR code ini kepada petugas sebelum memasuki studio.</p>
            </div>
          </div>
        </Card>

        <aside className="space-y-6">
          <Card>
            <h3 className="text-xl font-extrabold">Aksi Tiket</h3>
            <Button className="mt-5 w-full"><Download size={17} /> Unduh Tiket</Button>
            <Button variant="secondary" className="mt-3 w-full"><Mail size={17} /> Kirim ke Email</Button>
            <Button href="/history" variant="secondary" className="mt-3 w-full">Lihat Riwayat</Button>
            <Button href="/movies" variant="ghost" className="mt-3 w-full">Pesan Tiket Lain</Button>
          </Card>
          <Card>
            <h3 className="text-xl font-extrabold">Ringkasan Pembayaran</h3>
            <div className="mt-5 space-y-3 text-sm">
              {[
                ["Tiket Premiere x2", 160000],
                ["Snack", 119000],
                ["Biaya layanan", 4000],
                ["Promo", -30000],
                ["Total dibayar", 253000]
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-muted">{label}</span>
                  <span className="font-bold">{formatRupiah(Number(value))}</span>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </section>

      <Card className="mt-8">
        <h3 className="text-xl font-extrabold">Informasi Penting</h3>
        <div className="mt-5 grid grid-cols-4 gap-4 text-sm text-muted">
          <p>Datang minimal 15 menit sebelum film dimulai.</p>
          <p>Tiket yang sudah dibayar tidak dapat dibatalkan.</p>
          <p>Snack dapat diambil di counter Cineva sebelum masuk studio.</p>
          <p>QR code hanya berlaku untuk satu kali pemindaian.</p>
        </div>
      </Card>
    </main>
  );
}
