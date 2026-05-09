"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { selectedBooking } from "@/data/bookings";
import { snacks } from "@/data/snacks";
import { formatRupiah } from "@/lib/format";

export function SnackPicker() {
  const [quantities, setQuantities] = useState<Record<string, number>>({ "couple-combo": 1, "coca-cola": 2 });
  const snackTotal = snacks.reduce((sum, snack) => sum + snack.price * (quantities[snack.id] ?? 0), 0);
  const ticketTotal = selectedBooking.ticketPrice * selectedBooking.seats.length;
  const total = ticketTotal + snackTotal + selectedBooking.serviceFee;

  function setQuantity(id: string, value: number) {
    setQuantities((current) => ({ ...current, [id]: Math.max(0, value) }));
  }

  return (
    <div className="grid grid-cols-[1fr_360px] gap-8">
      <section>
        <div className="mb-7 flex gap-3">
          {["Semua", "Combo", "Popcorn", "Minuman", "Snack"].map((tab, index) => <Badge key={tab} variant={index === 0 ? "gold" : "default"}>{tab}</Badge>)}
        </div>
        <div className="grid grid-cols-3 gap-6">
          {snacks.map((snack, index) => (
            <Card key={snack.id} className="p-5">
              <div className="grid h-32 place-items-center rounded-3xl bg-gradient-to-br from-elevated to-bg">
                <span className="text-4xl font-extrabold text-gold/80">{index + 1}</span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{snack.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{snack.description}</p>
                </div>
                {snack.badge && <Badge variant="gold">{snack.badge}</Badge>}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-extrabold text-gold">{formatRupiah(snack.price)}</span>
                <div className="flex items-center gap-2">
                  <button className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-elevated" onClick={() => setQuantity(snack.id, (quantities[snack.id] ?? 0) - 1)} aria-label={`Kurangi ${snack.name}`}>
                    <Minus size={15} />
                  </button>
                  <span className="w-7 text-center font-bold">{quantities[snack.id] ?? 0}</span>
                  <button className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-elevated" onClick={() => setQuantity(snack.id, (quantities[snack.id] ?? 0) + 1)} aria-label={`Tambah ${snack.name}`}>
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <Card className="sticky top-28 h-fit">
        <h2 className="text-xl font-extrabold">Ringkasan Pesanan</h2>
        <div className="mt-5 space-y-3 text-sm">
          <p className="font-bold">{selectedBooking.movie}</p>
          <p className="text-muted">{selectedBooking.date} • {selectedBooking.time}</p>
          <p className="text-muted">{selectedBooking.cinema} • {selectedBooking.studio}</p>
          <p><span className="text-muted">Kursi:</span> E7, E8</p>
          <div className="flex justify-between border-t border-border pt-4">
            <span className="text-muted">Tiket Premiere</span>
            <span>{formatRupiah(ticketTotal)}</span>
          </div>
          {snacks.filter((snack) => quantities[snack.id]).map((snack) => (
            <div key={snack.id} className="flex justify-between">
              <span className="text-muted">{snack.name} x{quantities[snack.id]}</span>
              <span>{formatRupiah(snack.price * quantities[snack.id])}</span>
            </div>
          ))}
          <div className="flex justify-between">
            <span className="text-muted">Biaya layanan</span>
            <span>{formatRupiah(selectedBooking.serviceFee)}</span>
          </div>
        </div>
        <div className="mt-5 flex justify-between border-t border-border pt-5">
          <span className="text-muted">Total</span>
          <span className="text-2xl font-extrabold text-gold">{formatRupiah(total)}</span>
        </div>
        <Button href="/booking/checkout" className="mt-6 w-full">Lanjut Pembayaran</Button>
        <Button href="/booking/checkout" variant="ghost" className="mt-2 w-full">Lewati Snack</Button>
        <p className="mt-5 rounded-2xl border border-border bg-bg p-4 text-sm leading-6 text-muted">Snack dapat diambil di counter Cineva sebelum studio dibuka.</p>
      </Card>
    </div>
  );
}
