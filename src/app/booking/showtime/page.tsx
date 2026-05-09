import { Search } from "lucide-react";
import { BookingStepper } from "@/components/layout/BookingStepper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Poster } from "@/components/movie/Poster";
import { cinemas } from "@/data/cinemas";
import { movies } from "@/data/movies";
import { formatRupiah } from "@/lib/format";

export default function ShowtimePage() {
  const movie = movies[0];
  return (
    <main className="container-cineva py-10">
      <BookingStepper active={1} />
      <div className="mt-10 grid grid-cols-[340px_1fr_320px] gap-7">
        <Card className="h-fit">
          <Poster title={movie.title} tone={movie.tone} className="mx-auto w-48" />
          <h2 className="mt-5 text-2xl font-extrabold">{movie.title}</h2>
          <p className="mt-2 text-sm text-muted">{movie.genres.join(", ")} • {movie.duration} • {movie.ageRating}</p>
          <p className="mt-4 text-sm leading-6 text-muted">{movie.synopsis.slice(0, 170)}...</p>
          <Button href="/movies" variant="secondary" className="mt-6 w-full">Ubah Film</Button>
        </Card>

        <section>
          <h1 className="text-4xl font-extrabold">Pilih Jadwal</h1>
          <div className="mt-6 grid grid-cols-[1fr_180px] gap-4">
            <label className="flex h-12 items-center gap-3 rounded-2xl border border-border bg-surface px-4 text-muted">
              <Search size={18} />
              <input className="w-full bg-transparent text-sm outline-none" placeholder="Cari bioskop" />
            </label>
            <select className="rounded-2xl border border-border bg-surface px-4 text-sm font-bold outline-none">
              <option>Jakarta</option>
              <option>Bandung</option>
              <option>Surabaya</option>
            </select>
          </div>
          <div className="mt-5 flex gap-3">
            {["Hari Ini, 10 Mei", "Besok, 11 Mei", "Sel, 12 Mei", "Rab, 13 Mei"].map((date, index) => <Badge key={date} variant={index === 0 ? "gold" : "default"}>{date}</Badge>)}
          </div>
          <div className="mt-4 flex gap-3">
            {["Terdekat", "Dolby Atmos", "Premiere", "Harga Terendah"].map((chip, index) => <Badge key={chip} variant={index === 2 ? "gold" : "default"}>{chip}</Badge>)}
          </div>
          <div className="mt-7 space-y-5">
            {cinemas.slice(0, 3).map((cinema) => (
              <Card key={cinema.name}>
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{cinema.name}</h3>
                    <p className="mt-2 text-sm text-muted">{cinema.area} • {cinema.distance}</p>
                  </div>
                  <div className="flex gap-2">{cinema.facilities.map((facility) => <Badge key={facility}>{facility}</Badge>)}</div>
                </div>
                {["Pagi", "Siang", "Malam"].map((period) => (
                  <div key={period} className="mt-5">
                    <p className="mb-3 text-sm font-bold text-muted">{period}</p>
                    <div className="grid grid-cols-4 gap-3">
                      {cinema.showtimes
                        .filter((show) => period === "Pagi" ? show.time < "12:00" : period === "Siang" ? show.time >= "12:00" && show.time < "18:00" : show.time >= "18:00")
                        .map((show) => (
                          <Button key={show.time} href="/booking/seats" variant={show.time === "19:30" ? "primary" : "secondary"} className="h-auto flex-col py-4">
                            <span>{show.time}</span>
                            <span className="text-xs opacity-80">{show.format}</span>
                            <span className="text-xs opacity-80">{formatRupiah(show.price)}</span>
                          </Button>
                        ))}
                    </div>
                  </div>
                ))}
              </Card>
            ))}
          </div>
        </section>

        <Card className="sticky top-28 h-fit">
          <h2 className="text-xl font-extrabold">Ringkasan Booking</h2>
          <div className="mt-5 space-y-3 text-sm">
            <p><span className="text-muted">Film:</span> Operasi Garuda</p>
            <p><span className="text-muted">Tanggal:</span> Senin, 10 Mei</p>
            <p><span className="text-muted">Bioskop:</span> Cineva Kota Kasablanka</p>
            <p><span className="text-muted">Jam:</span> 19:30</p>
            <p><span className="text-muted">Format:</span> Premiere</p>
            <p><span className="text-muted">Harga mulai:</span> {formatRupiah(80000)}</p>
          </div>
          <Button href="/booking/seats" className="mt-6 w-full">Lanjut Pilih Kursi</Button>
        </Card>
      </div>
    </main>
  );
}
