export type Movie = {
  id: string;
  title: string;
  genres: string[];
  duration: string;
  ageRating: string;
  language: string;
  rating: number;
  director?: string;
  releaseDate?: string;
  startingPrice: number;
  synopsis: string;
  tone: string;
};

export const movies: Movie[] = [
  {
    id: "operasi-garuda",
    title: "Operasi Garuda",
    genres: ["Action", "Thriller"],
    duration: "2j 10m",
    ageRating: "13+",
    language: "Indonesia",
    rating: 8.9,
    director: "Raka Pradipta",
    releaseDate: "10 Mei 2026",
    startingPrice: 65000,
    tone: "from-[#4b160f] via-[#161822] to-[#06070b]",
    synopsis:
      "Misi rahasia dimulai ketika satu tim elit harus menghentikan ancaman besar sebelum waktu habis. Di tengah tekanan politik dan waktu yang semakin sempit, mereka harus memilih antara menjalankan perintah atau menyelamatkan lebih banyak nyawa."
  },
  {
    id: "langit-setelah-senja",
    title: "Langit Setelah Senja",
    genres: ["Drama", "Romance"],
    duration: "1j 48m",
    ageRating: "SU",
    language: "Indonesia",
    rating: 8.7,
    startingPrice: 45000,
    tone: "from-[#513019] via-[#1a1821] to-[#07080d]",
    synopsis: "Dua sahabat lama bertemu kembali di kota yang sama dan menemukan arti pulang yang tidak pernah sederhana."
  },
  {
    id: "rumah-di-ujung-jalan",
    title: "Rumah di Ujung Jalan",
    genres: ["Horror", "Mystery"],
    duration: "1j 42m",
    ageRating: "17+",
    language: "Indonesia",
    rating: 8.2,
    startingPrice: 55000,
    tone: "from-[#1f2924] via-[#161820] to-[#07080d]",
    synopsis: "Sebuah keluarga pindah ke rumah tua dan menemukan bahwa beberapa pintu sebaiknya tidak pernah dibuka."
  },
  {
    id: "planet-kecil-nara",
    title: "Planet Kecil Nara",
    genres: ["Animation", "Adventure"],
    duration: "1j 35m",
    ageRating: "SU",
    language: "Indonesia",
    rating: 8.5,
    startingPrice: 50000,
    tone: "from-[#1d4652] via-[#172030] to-[#07080d]",
    synopsis: "Nara menjelajahi planet kecil yang menyimpan rahasia persahabatan, keberanian, dan rumah baru."
  },
  {
    id: "kota-tanpa-nama",
    title: "Kota Tanpa Nama",
    genres: ["Sci-Fi", "Drama"],
    duration: "2j 05m",
    ageRating: "13+",
    language: "Indonesia",
    rating: 8.4,
    startingPrice: 60000,
    tone: "from-[#23395c] via-[#171924] to-[#07080d]",
    synopsis: "Seorang arsiparis mencari identitas kota futuristik yang menghapus ingatan warganya setiap tengah malam."
  },
  {
    id: "rute-terakhir",
    title: "Rute Terakhir",
    genres: ["Thriller", "Mystery"],
    duration: "1j 55m",
    ageRating: "17+",
    language: "Indonesia",
    rating: 8.1,
    startingPrice: 55000,
    tone: "from-[#3a2420] via-[#171820] to-[#07080d]",
    synopsis: "Perjalanan malam terakhir sebuah bus berubah menjadi teka-teki ketika satu penumpang menghilang tanpa jejak."
  }
];

export const comingSoon = [
  { title: "Kota Tanpa Nama", date: "20 Mei" },
  { title: "Di Balik Kabut", date: "28 Mei" },
  { title: "Rute Terakhir", date: "5 Juni" }
];
