"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { formatRupiah } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { selectedBooking } from "@/data/bookings";

const occupied = new Set(["B3", "B4", "B5", "C9", "C10", "D1", "D2", "F6", "F7", "F8", "G12", "G13"]);
const disabled = new Set(["A1", "A2", "J13", "J14"]);
const premiumRows = new Set(["H", "I"]);
const couplePairs = ["J1-J2", "J3-J4", "J5-J6", "J7-J8", "J9-J10", "J11-J12"];
const rows = "ABCDEFGHIJ".split("");

export function SeatMap() {
  const [selected, setSelected] = useState<string[]>(["E7", "E8"]);
  const total = selected.length * selectedBooking.ticketPrice + selectedBooking.serviceFee;

  const selectedText = useMemo(() => selected.join(", ") || "Belum memilih", [selected]);

  function toggle(seat: string) {
    if (occupied.has(seat) || disabled.has(seat)) return;
    setSelected((current) => current.includes(seat) ? current.filter((item) => item !== seat) : current.length >= 8 ? current : [...current, seat]);
  }

  return (
    <div className="grid grid-cols-[1fr_360px] gap-8">
      <Card>
        <div className="screen-arc" />
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Layar</p>
          <p className="mt-1 text-sm text-muted">Posisi layar</p>
        </div>
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row} className="grid grid-cols-[28px_repeat(7,42px)_30px_repeat(7,42px)] items-center gap-2">
              <span className="text-sm font-bold text-muted">{row}</span>
              {Array.from({ length: 14 }, (_, index) => {
                const number = index + 1;
                const seat = `${row}${number}`;
                const isSelected = selected.includes(seat);
                const isOccupied = occupied.has(seat);
                const isDisabled = disabled.has(seat);
                const isPremium = premiumRows.has(row);
                const isCouple = row === "J" && number % 2 === 1 && number <= 12;
                if (row === "J" && number % 2 === 0 && number <= 12) return null;
                return (
                  <button
                    key={seat}
                    onClick={() => {
                      if (isCouple) {
                        const pair = [`J${number}`, `J${number + 1}`];
                        const allSelected = pair.every((item) => selected.includes(item));
                        setSelected((current) => allSelected ? current.filter((item) => !pair.includes(item)) : [...new Set([...current, ...pair])].slice(0, 8));
                        return;
                      }
                      toggle(seat);
                    }}
                    disabled={isOccupied || isDisabled}
                    aria-label={`Kursi ${seat}`}
                    className={cn(
                      "h-9 rounded-lg border text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-gold/70",
                      number === 8 && "col-start-10",
                      isCouple && "col-span-2 w-[88px]",
                      isSelected && "border-gold bg-gold text-bg",
                      !isSelected && !isOccupied && !isDisabled && !isPremium && "border-border bg-bg text-muted hover:border-gold hover:text-text",
                      isPremium && !isSelected && "border-gold/50 bg-bg text-gold",
                      isOccupied && "cursor-not-allowed border-[#2f323b] bg-[#2a2d34] text-[#6f7480]",
                      isDisabled && "cursor-not-allowed border-border bg-surface text-muted opacity-35"
                    )}
                  >
                    {isCouple ? `${number}-${number + 1}` : number}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-6 gap-3 text-xs text-muted">
          {[
            ["Tersedia", "border-border bg-bg"],
            ["Dipilih", "border-gold bg-gold"],
            ["Terisi", "border-[#2f323b] bg-[#2a2d34]"],
            ["Tidak Tersedia", "border-border bg-surface opacity-40"],
            ["Premium", "border-gold/50 bg-bg"],
            ["Couple Seat", "border-gold/30 bg-elevated"]
          ].map(([label, style]) => (
            <div key={label} className="flex items-center gap-2">
              <span className={cn("h-5 w-8 rounded-md border", style)} />
              {label}
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-border bg-bg p-5 text-sm leading-7 text-muted">
          <p>Pilih maksimal 8 kursi dalam satu transaksi.</p>
          <p>Pastikan kursi yang dipilih sesuai sebelum lanjut ke pembayaran.</p>
          <p>Kursi yang sudah dibayar tidak dapat diubah.</p>
          <p className="mt-3 font-bold text-gold">Couple seat tersedia: {couplePairs.join(", ")}</p>
        </div>
      </Card>

      <Card className="sticky top-28 h-fit">
        <h2 className="text-xl font-extrabold">Ringkasan Pesanan</h2>
        <div className="mt-5 space-y-3 text-sm">
          <p><span className="text-muted">Film:</span> {selectedBooking.movie}</p>
          <p><span className="text-muted">Bioskop:</span> {selectedBooking.cinema}</p>
          <p><span className="text-muted">Studio:</span> {selectedBooking.studio}</p>
          <p><span className="text-muted">Tanggal:</span> {selectedBooking.date}</p>
          <p><span className="text-muted">Jam:</span> {selectedBooking.time}</p>
          <p><span className="text-muted">Format:</span> {selectedBooking.format}</p>
          <p><span className="text-muted">Kursi:</span> {selectedText}</p>
        </div>
        <div className="mt-5 border-t border-border pt-5 text-sm">
          <div className="flex justify-between"><span className="text-muted">Tiket Premiere</span><span>{formatRupiah(selectedBooking.ticketPrice)} x {selected.length}</span></div>
          <div className="mt-3 flex justify-between"><span className="text-muted">Biaya layanan</span><span>{formatRupiah(selectedBooking.serviceFee)}</span></div>
        </div>
        <div className="mt-5 flex justify-between">
          <span className="text-muted">Total</span>
          <span className="text-2xl font-extrabold text-gold">{formatRupiah(total)}</span>
        </div>
        <Button href="/booking/snacks" className="mt-6 w-full" disabled={selected.length === 0}>Lanjut Pembayaran</Button>
        <Button href="/booking/showtime" variant="ghost" className="mt-2 w-full">Ubah Jadwal</Button>
      </Card>
    </div>
  );
}
