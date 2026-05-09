import { Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Footer } from "@/components/layout/Footer";
import { Poster } from "@/components/movie/Poster";
import { cinemas } from "@/data/cinemas";
import { movies } from "@/data/movies";
import { formatRupiah } from "@/lib/format";

export default function MovieDetailPage() {
  const movie = movies[0];
  const dates = ["Hari Ini, 10 Mei", "Besok, 11 Mei", "Sel, 12 Mei", "Rab, 13 Mei", "Kam, 14 Mei", "Jum, 15 Mei"];
  const cast = ["Ardan Prasetya", "Naya Kirana", "Bima Hartono", "Salsabila Putri", "Damar Wijaya"];

  return (
    <main>
      <section className="border-b border-border bg-gradient-to-b from-elevated to-bg">
        <div className="container-cineva grid grid-cols-[340px_1fr] gap-12 py-16">
          <Poster title={movie.title} tone={movie.tone} />
          <div className="flex flex-col justify-center">
            <div className="flex gap-2">{movie.genres.map((genre) => <Badge key={genre} variant="gold">{genre}</Badge>)}</div>
            <h1 className="mt-6 text-6xl font-extrabold">{movie.title}</h1>
            <div className="mt-5 flex items-center gap-5 text-sm font-bold text-muted">
              <span>{movie.duration}</span>
              <span>{movie.ageRating}</span>
              <span>Bahasa {movie.language}</span>
              <span className="flex items-center gap-1 text-gold"><Star size={17} fill="currentColor" /> {movie.rating}</span>
            </div>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted">{movie.synopsis}</p>
            <div className="mt-9 flex gap-4">
              <Button href="/booking/showtime">Pilih Jadwal</Button>
              <Button variant="secondary"><Play size={17} /> Lihat Trailer</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-cineva grid grid-cols-[1fr_360px] gap-8 py-16">
        <div className="space-y-8">
          <Card className="grid grid-cols-[240px_1fr] gap-8">
            <div className="grid h-40 place-items-center rounded-3xl bg-gradient-to-br from-[#392016] to-[#090a10]">
              <Play className="text-gold" size={44} />
            </div>
            <div>
              <Badge variant="gold">Trailer Resmi</Badge>
              <h2 className="mt-4 text-3xl font-extrabold">Cuplikan misi berisiko tinggi</h2>
              <p className="mt-3 text-muted">Lihat atmosfer, karakter utama, dan tensi cerita sebelum memilih jadwal.</p>
            </div>
          </Card>

          <div className="grid grid-cols-5 gap-4">
            {[
              ["Sutradara", "Raka Pradipta"],
              ["Bahasa", "Indonesia"],
              ["Subtitle", "Bahasa Inggris"],
              ["Format", "Regular 2D, Dolby Atmos, Premiere"],
              ["Tanggal Rilis", "10 Mei 2026"]
            ].map(([label, value]) => (
              <Card key={label} className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{label}</p>
                <p className="mt-3 text-sm font-bold">{value}</p>
              </Card>
            ))}
          </div>

          <section>
            <h2 className="text-3xl font-extrabold">Pemeran</h2>
            <div className="mt-5 flex gap-6">
              {cast.map((person) => (
                <div key={person} className="w-36 text-center">
                  <div className="mx-auto h-24 w-24 rounded-full border border-border bg-gradient-to-br from-elevated to-surface" />
                  <p className="mt-3 text-sm font-bold">{person}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-extrabold">Pilih Jadwal</h2>
            <div className="mt-5 flex gap-3">
              {dates.map((date, index) => <Badge key={date} variant={index === 0 ? "gold" : "default"}>{date}</Badge>)}
            </div>
            <div className="mt-6 space-y-5">
              {cinemas.slice(0, 3).map((cinema) => (
                <Card key={cinema.name}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{cinema.name}</h3>
                      <p className="mt-2 text-sm text-muted">{cinema.address} • {cinema.distance}</p>
                    </div>
                    <div className="flex gap-2">{cinema.facilities.map((facility) => <Badge key={facility}>{facility}</Badge>)}</div>
                  </div>
                  <div className="mt-5 grid grid-cols-5 gap-3">
                    {cinema.showtimes.map((show) => (
                      <Button key={show.time} href="/booking/seats" variant={show.time === "19:30" ? "primary" : "secondary"} className="h-auto flex-col py-4">
                        <span className="text-lg">{show.time}</span>
                        <span className="text-xs opacity-80">{show.studio} • {show.format}</span>
                        <span className="text-xs opacity-80">{formatRupiah(show.price)} • {show.available} kursi</span>
                      </Button>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>
        <Card className="sticky top-28 h-fit">
          <p className="text-sm text-muted">Jadwal terpilih</p>
          <h3 className="mt-2 text-2xl font-extrabold">Operasi Garuda</h3>
          <div className="mt-5 space-y-3 text-sm">
            <p><span className="text-muted">Tanggal:</span> Senin, 10 Mei</p>
            <p><span className="text-muted">Bioskop:</span> Cineva Kota Kasablanka</p>
            <p><span className="text-muted">Jam:</span> 19:30</p>
          </div>
          <Button href="/booking/seats" className="mt-6 w-full">Lanjut Pilih Kursi</Button>
        </Card>
      </section>
      <Footer />
    </main>
  );
}
