import { BookingStepper } from "@/components/layout/BookingStepper";
import { Button } from "@/components/ui/Button";
import { SnackPicker } from "@/components/booking/SnackPicker";

export default function SnacksPage() {
  return (
    <main className="container-cineva py-10">
      <BookingStepper active={3} />
      <div className="mt-10 flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-extrabold">Tambah Snack?</h1>
          <p className="mt-3 text-muted">Lengkapi pengalaman nontonmu dengan popcorn, minuman, dan paket hemat.</p>
        </div>
        <Button href="/booking/checkout" variant="secondary">Lewati</Button>
      </div>
      <div className="mt-8">
        <SnackPicker />
      </div>
    </main>
  );
}
