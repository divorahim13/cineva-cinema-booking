import { Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Poster } from "@/components/movie/Poster";
import { formatRupiah } from "@/lib/format";
import type { Movie } from "@/data/movies";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <article className="group">
      <a href={`/movies/${movie.id}`} aria-label={`Lihat detail ${movie.title}`}>
        <div className="relative">
          <Poster title={movie.title} tone={movie.tone} className="transition duration-300 group-hover:-translate-y-1 group-hover:border group-hover:border-gold/30" />
          <div className="absolute right-4 top-4">
            <Badge variant="gold">{movie.ageRating}</Badge>
          </div>
        </div>
      </a>
      <div className="mt-4 space-y-3">
        <div>
          <h3 className="text-lg font-bold text-text">{movie.title}</h3>
          <p className="mt-1 text-sm text-muted">{movie.genres.join(", ")} • {movie.duration}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-sm font-bold text-gold">
            <Star size={15} fill="currentColor" /> {movie.rating}
          </span>
          <span className="text-sm text-muted">Mulai {formatRupiah(movie.startingPrice)}</span>
        </div>
        <Button href={`/movies/${movie.id}`} className="w-full">Pesan Tiket</Button>
      </div>
    </article>
  );
}
