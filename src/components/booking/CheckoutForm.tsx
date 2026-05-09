"use client";

import { Lock, QrCode } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { selectedBooking } from "@/data/bookings";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/cn";

const methods = [
  ["QRIS", "Bayar dengan aplikasi e-wallet atau mobile banking"],
  ["Virtual Account", "BCA, Mandiri, BNI, BRI"],
  ["E-Wallet", "GoPay, OVO, DANA, ShopeePay"],
  ["Kartu Kredit/Debit", "Visa, Mastercard"]
];

export function CheckoutForm() {
  const [selected, setSelected] = useState("QRIS");
  const total = 253000;
  return (
    <div className="grid grid-cols-[1fr_380px] gap-8">
      <section className="space-y-6">
        <Card>
          <h2 className="text-2xl font-extrabold">Informasi Kontak</h2>
          <div className="mt-5 grid grid-cols-2 gap-4">
            {[
              ["Nama Lengkap", selectedBooking.user],
              ["Email", selectedBooking.email],
              ["Nomor Telepon", selectedBooking.phone]
            ].map(([label, value]) => (
              <label key={label} className={label === "Nama Lengkap" ? "col-span-2" : ""}>
                <span className="text-sm font-bold text-muted">{label}</span>
                <input className="mt-2 h-12 w-full rounded-2xl border border-border bg-bg px-4 outline-none focus:border-gold" defaultValue={value} />
              </label>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">E-ticket akan dikirim ke email dan nomor telepon yang terdaftar.</p>
        </Card>

        <Card>
          <h2 className="text-2xl font-extrabold">Metode Pembayaran</h2>
          <div className="mt-5 grid grid-cols-2 gap-4">
            {methods.map(([name, desc]) => (
              <button key={name} onClick={() => setSelected(name)} className={cn("rounded-3xl border p-5 text-left transition", selected === name ? "border-gold bg-gold/10" : "border-border bg-bg hover:border-gold/50")}>
                <div className="flex items-center gap-3">
                  <QrCode className={selected === name ? "text-gold" : "text-muted"} size={20} />
                  <span className="font-bold">{name}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{desc}</p>
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-extrabold">Kode Promo</h2>
          <div className="mt-5 flex gap-3">
            <input className="h-12 flex-1 rounded-2xl border border-border bg-bg px-4 outline-none focus:border-gold" defaultValue="CINEVA30" aria-label="Masukkan kode promo" />
            <Button>Gunakan</Button>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-success/25 bg-success/10 p-4">
            <span className="text-sm font-bold text-success">CINEVA30 berhasil digunakan</span>
            <span className="font-bold text-success">-Rp30.000</span>
          </div>
        </Card>

        <Card className="flex items-start gap-4">
          <Lock className="text-gold" />
          <div>
            <h2 className="font-extrabold">Pembayaran aman dan terenkripsi</h2>
            <p className="mt-2 text-sm text-muted">Data pembayaranmu diproses melalui sistem pembayaran terpercaya.</p>
          </div>
        </Card>
      </section>

      <Card className="sticky top-28 h-fit">
        <div className="mb-5 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-sm font-bold text-gold">Selesaikan pembayaran dalam 09:58</div>
        <h2 className="text-xl font-extrabold">Ringkasan Pesanan</h2>
        <div className="mt-5 space-y-3 text-sm">
          <p className="font-bold">Operasi Garuda</p>
          <p className="text-muted">Cineva Kota Kasablanka</p>
          <p className="text-muted">Senin, 10 Mei 2026 • 19:30 • Studio 4 • Premiere</p>
          <p>Kursi E7, E8</p>
          {[
            ["Tiket Premiere Rp80.000 x 2", 160000],
            ["Couple Combo x1", 75000],
            ["Coca-Cola Medium x2", 44000],
            ["Biaya layanan", 4000],
            ["Promo CINEVA30", -30000]
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between border-t border-border pt-3">
              <span className="text-muted">{label}</span>
              <span>{formatRupiah(Number(value))}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-between border-t border-border pt-5">
          <span className="text-muted">Total</span>
          <span className="text-2xl font-extrabold text-gold">{formatRupiah(total)}</span>
        </div>
        <Button href="/booking/success" className="mt-6 w-full">Bayar Sekarang</Button>
        <p className="mt-4 text-xs leading-5 text-muted">Dengan melanjutkan pembayaran, kamu menyetujui syarat dan ketentuan Cineva.</p>
      </Card>
    </div>
  );
}
