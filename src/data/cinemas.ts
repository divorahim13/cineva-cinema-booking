export type Showtime = {
  time: string;
  format: string;
  studio: string;
  price: number;
  available: number;
};

export type Cinema = {
  name: string;
  city: string;
  area: string;
  distance: string;
  facilities: string[];
  address: string;
  showtimes: Showtime[];
};

export const cinemas: Cinema[] = [
  {
    name: "Cineva Grand Indonesia",
    city: "Jakarta",
    area: "Jakarta Pusat",
    distance: "2.1 km",
    facilities: ["Regular 2D", "Dolby Atmos", "Premiere"],
    address: "Grand Indonesia, Jakarta Pusat",
    showtimes: [
      { time: "10:30", format: "Regular 2D", studio: "Studio 2", price: 55000, available: 64 },
      { time: "12:30", format: "Regular 2D", studio: "Studio 2", price: 55000, available: 52 },
      { time: "15:10", format: "Regular 2D", studio: "Studio 2", price: 55000, available: 48 },
      { time: "18:45", format: "Dolby Atmos", studio: "Studio 3", price: 65000, available: 42 },
      { time: "21:20", format: "Premiere", studio: "Studio 5", price: 85000, available: 20 }
    ]
  },
  {
    name: "Cineva Kota Kasablanka",
    city: "Jakarta",
    area: "Jakarta Selatan",
    distance: "4.8 km",
    facilities: ["Regular 2D", "Premiere"],
    address: "Kota Kasablanka, Jakarta Selatan",
    showtimes: [
      { time: "13:00", format: "Regular 2D", studio: "Studio 1", price: 50000, available: 56 },
      { time: "16:30", format: "Regular 2D", studio: "Studio 1", price: 50000, available: 40 },
      { time: "19:30", format: "Premiere", studio: "Studio 4", price: 80000, available: 18 }
    ]
  },
  {
    name: "Cineva Mall Kelapa Gading",
    city: "Jakarta",
    area: "Jakarta Utara",
    distance: "7.2 km",
    facilities: ["Regular 2D", "Dolby Atmos"],
    address: "Mall Kelapa Gading, Jakarta Utara",
    showtimes: [
      { time: "14:15", format: "Regular 2D", studio: "Studio 2", price: 50000, available: 60 },
      { time: "17:45", format: "Dolby Atmos", studio: "Studio 3", price: 65000, available: 36 },
      { time: "20:50", format: "Dolby Atmos", studio: "Studio 3", price: 65000, available: 24 }
    ]
  },
  {
    name: "Cineva Bandung Central",
    city: "Bandung",
    area: "Bandung",
    distance: "3.3 km",
    facilities: ["Regular 2D", "Dolby Atmos"],
    address: "Bandung Central",
    showtimes: []
  },
  {
    name: "Cineva Tunjungan Plaza",
    city: "Surabaya",
    area: "Surabaya",
    distance: "5.5 km",
    facilities: ["Regular 2D", "Premiere"],
    address: "Tunjungan Plaza, Surabaya",
    showtimes: []
  },
  {
    name: "Cineva Beachwalk Bali",
    city: "Bali",
    area: "Kuta",
    distance: "4.2 km",
    facilities: ["Regular 2D", "Dolby Atmos", "Premiere"],
    address: "Beachwalk Bali, Kuta",
    showtimes: []
  }
];
