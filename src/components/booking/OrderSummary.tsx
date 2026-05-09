import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { selectedBooking } from "@/data/bookings";
import { formatRupiah } from "@/lib/format";

type Line = { label: string; value: string; muted?: boolean };

export function OrderSummary({ title = "Ringkasan Pesanan", lines, total, cta, href }: { title?: string; lines: Line[]; total: number; cta: string; href: string }) {
  return (
    <Card className="sticky top-28">
      <h3 className="text-xl font-extrabold">{title}</h3>
      <div className="mt-5 space-y-3 border-b border-border pb-5">
        <div>
          <p className="text-sm text-muted">Film</p>
          <p className="font-bold">{selectedBooking.movie}</p>
        </div>
        {lines.map((line) => (
          <div key={line.label} className="flex justify-between gap-4 text-sm">
            <span className={line.muted ? "text-muted" : "text-text"}>{line.label}</span>
            <span className="text-right font-semibold">{line.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-end justify-between">
        <span className="text-muted">Total</span>
        <span className="text-2xl font-extrabold text-gold">{formatRupiah(total)}</span>
      </div>
      <Button href={href} className="mt-6 w-full">{cta}</Button>
      <Button href="/booking/showtime" variant="ghost" className="mt-2 w-full">Ubah Jadwal</Button>
    </Card>
  );
}
