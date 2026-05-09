import { CalendarDays, MapPin, Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Footer } from "@/components/layout/Footer";
import { MovieCard } from "@/components/movie/MovieCard";
import { Poster } from "@/components/movie/Poster";
import { cinemas } from "@/data/cinemas";
import { comingSoon, movies } from "@/data/movies";

export default function HomePage() {
  const featured = movies[0];
  return (
    <main>
      <section className="container-cineva py-14">
        <div className="grid min-h-[620px] grid-cols-[1.05fr_0.95fr] overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-[#151820] via-[#0f1017] to-[#08090d] shadow-premium">
          <div className="flex flex-col justify-center p-12">
            <div className="flex gap-2">
              {featured.genres.map((genre) => <Badge key={genre} variant="gold">{genre}</Badge>)}
              <Badge>{featured.duration}</Badge>
              <Badge>{featured.ageRating}</Badge>
            </div>
            <h1 className="mt-7 max-w-xl text-6xl font-extrabold leading-[1.05] tracking-tight">{featured.title}</h1>
            <div className="mt-5 flex items-center gap-4 text-sm font-bold text-muted">
              <span className="flex items-center gap-1 text-gold"><Star size={17} fill="currentColor" /> {featured.rating}</span>
              <span>Bahasa {featured.language}</span>
              <span>Rilis {featured.releaseDate}</span>
            </div>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{featured.synopsis}</p>
            <div className="mt-9 flex gap-4">
              <Button href="/booking/showtime">Pesan Sekarang</Button>
              <Button href="/movies/operasi-garuda" variant="secondary"><Play size={17} /> Lihat Trailer</Button>
            </div>
            <div className="mt-12 flex gap-2" aria-label="Indikator carousel">
              <span className="h-2 w-10 rounded-full bg-gold" />
              <span className="h-2 w-2 rounded-full bg-border" />
              <span className="h-2 w-2 rounded-full bg-border" />
            </div>
          </div>
          <div className="relative flex items-center justify-center p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(224,177,92,0.16),transparent_34rem)]" />
            <Poster title={featured.title} tone={featured.tone} className="relative w-[360px] rotate-2 border border-gold/20" />
          </div>
        </div>
      </section>

      <section className="container-cineva py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-4xl font-extrabold">Sedang Tayang</h2>
            <p className="mt-3 text-muted">Pilih film favoritmu dan pesan kursi terbaik hari ini.</p>
          </div>
          <div className="flex gap-2">
            {["Semua", "Action", "Drama", "Horror", "Animation", "Romance"].map((item, index) => (
              <Badge key={item} variant={index === 0 ? "gold" : "default"}>{item}</Badge>
            ))}
          </div>
        </div>
        <div className="mt-9 grid grid-cols-4 gap-6">
          {movies.slice(0, 4).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      </section>

      <section className="container-cineva py-12">
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
          <Card>
            <h2 className="text-3xl font-extrabold">Segera Tayang</h2>
            <p className="mt-3 text-muted">Tambahkan pengingat untuk film yang paling kamu tunggu.</p>
          </Card>
          <div className="grid grid-cols-3 gap-6">
            {comingSoon.map((item) => (
              <Card key={item.title} className="p-5">
                <CalendarDays className="text-gold" size={24} />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">Tayang {item.date}</p>
                <Button variant="secondary" className="mt-5 w-full">Ingatkan Saya</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-cineva py-20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-extrabold">Pilih Bioskop Terdekat</h2>
            <p className="mt-3 text-muted">Jadwal terbaik dari cabang Cineva di Jakarta.</p>
          </div>
          <Button variant="secondary"><MapPin size={17} /> Jakarta</Button>
        </div>
        <div className="mt-9 grid grid-cols-3 gap-6">
          {cinemas.slice(0, 3).map((cinema) => (
            <Card key={cinema.name}>
              <h3 className="text-xl font-bold">{cinema.name}</h3>
              <p className="mt-2 text-sm text-muted">{cinema.address} • {cinema.distance}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cinema.facilities.map((facility) => <Badge key={facility}>{facility}</Badge>)}
              </div>
              <p className="mt-5 text-sm font-bold text-gold">{cinema.showtimes?.length ?? 0} jadwal tersedia hari ini</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="promo" className="container-cineva py-12">
        <div className="grid grid-cols-3 gap-6">
          {["Diskon 30% pakai QRIS", "Paket Nonton Berdua mulai Rp99.000", "Combo Popcorn Hemat"].map((promo) => (
            <Card key={promo} className="bg-gradient-to-br from-elevated to-surface">
              <Badge variant="gold">Promo Spesial</Badge>
              <h3 className="mt-5 text-2xl font-extrabold">{promo}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">Berlaku untuk transaksi tertentu di aplikasi dan website Cineva.</p>
            </Card>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
