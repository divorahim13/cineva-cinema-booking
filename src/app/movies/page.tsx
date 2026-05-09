import { Search, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Footer } from "@/components/layout/Footer";
import { MovieCard } from "@/components/movie/MovieCard";
import { movies } from "@/data/movies";

const filterGroups = {
  Genre: ["Action", "Drama", "Horror", "Animation", "Romance", "Comedy", "Thriller"],
  "Rating Usia": ["SU", "13+", "17+", "21+"],
  Format: ["Regular 2D", "3D", "Dolby Atmos", "Premiere"],
  Bahasa: ["Indonesia", "Inggris", "Jepang", "Korea"],
  Durasi: ["Di bawah 90 menit", "90-120 menit", "Lebih dari 120 menit"]
};

export default function MoviesPage() {
  return (
    <main className="container-cineva py-14">
      <p className="text-sm font-semibold text-muted">Beranda / Film</p>
      <div className="mt-5 flex items-end justify-between">
        <div>
          <h1 className="text-5xl font-extrabold">Pilih Film</h1>
          <p className="mt-4 text-lg text-muted">Temukan film yang sedang tayang dan pilih jadwal nonton terbaik.</p>
        </div>
        <div className="flex gap-3">
          <label className="flex h-12 w-[320px] items-center gap-3 rounded-2xl border border-border bg-surface px-4 text-muted">
            <Search size={18} />
            <input className="w-full bg-transparent text-sm outline-none" placeholder="Cari judul film" />
          </label>
          <select className="h-12 rounded-2xl border border-border bg-surface px-4 text-sm font-bold text-text outline-none">
            <option>Terpopuler</option>
            <option>Rating Tertinggi</option>
            <option>Terbaru</option>
            <option>Durasi Terpendek</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-[280px_1fr] gap-8">
        <aside>
          <Card>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="text-gold" size={20} />
              <h2 className="text-xl font-bold">Filter</h2>
            </div>
            <div className="mt-6 space-y-7">
              {Object.entries(filterGroups).map(([group, items]) => (
                <div key={group}>
                  <h3 className="text-sm font-bold text-text">{group}</h3>
                  <div className="mt-3 space-y-3">
                    {items.map((item) => (
                      <label key={item} className="flex items-center gap-3 text-sm text-muted">
                        <input type="checkbox" className="h-4 w-4 accent-gold" /> {item}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <Button className="mt-7 w-full">Terapkan Filter</Button>
            <Button variant="ghost" className="mt-2 w-full">Reset</Button>
          </Card>
        </aside>
        <section>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold">Menampilkan 24 film</p>
              <div className="mt-3 flex gap-2">
                <Badge variant="gold">Jakarta</Badge>
                <Badge>Regular 2D</Badge>
                <Badge>Rating 13+</Badge>
              </div>
            </div>
            <p className="text-sm text-muted">Film tidak ditemukan. Coba gunakan kata kunci lain.</p>
          </div>
          <div className="mt-8 grid grid-cols-4 gap-6">
            {movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
            {movies.slice(0, 2).map((movie) => <MovieCard key={`${movie.id}-copy`} movie={movie} />)}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
