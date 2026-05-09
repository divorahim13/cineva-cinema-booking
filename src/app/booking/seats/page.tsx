import { BookingStepper } from "@/components/layout/BookingStepper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SeatMap } from "@/components/booking/SeatMap";

export default function SeatsPage() {
  return (
    <main className="container-cineva py-10">
      <BookingStepper active={2} />
      <div className="mt-10">
        <h1 className="text-4xl font-extrabold">Pilih Kursi</h1>
        <p className="mt-3 text-muted">Pilih kursi terbaikmu. Kursi akan ditahan sementara selama proses pemesanan.</p>
      </div>
      <Card className="mt-7 flex items-center justify-between">
        <div>
          <Badge variant="gold">Operasi Garuda</Badge>
          <h2 className="mt-3 text-2xl font-extrabold">Cineva Kota Kasablanka</h2>
          <p className="mt-2 text-muted">Senin, 10 Mei 2026 • 19:30 • Studio 4 • Premiere</p>
        </div>
        <Button href="/booking/showtime" variant="secondary">Ubah Jadwal</Button>
      </Card>
      <div className="mt-5 rounded-3xl border border-gold/25 bg-gold/10 p-4 text-center text-sm font-bold text-gold">
        Kursi yang dipilih akan ditahan selama 07:32 menit
      </div>
      <div className="mt-8">
        <SeatMap />
      </div>
    </main>
  );
}
