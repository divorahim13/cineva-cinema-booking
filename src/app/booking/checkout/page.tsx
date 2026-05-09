import { BookingStepper } from "@/components/layout/BookingStepper";
import { CheckoutForm } from "@/components/booking/CheckoutForm";

export default function CheckoutPage() {
  return (
    <main className="container-cineva py-10">
      <BookingStepper active={3} />
      <div className="mt-10">
        <h1 className="text-4xl font-extrabold">Pembayaran</h1>
        <p className="mt-3 text-muted">Periksa kembali pesananmu sebelum menyelesaikan transaksi.</p>
      </div>
      <div className="mt-8">
        <CheckoutForm />
      </div>
    </main>
  );
}
