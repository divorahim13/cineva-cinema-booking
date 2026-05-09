export type Snack = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Combo" | "Popcorn" | "Minuman" | "Snack";
  badge?: string;
};

export const snacks: Snack[] = [
  {
    id: "couple-combo",
    name: "Couple Combo",
    description: "2 popcorn regular + 2 minuman medium",
    price: 75000,
    category: "Combo",
    badge: "Paling Hemat"
  },
  {
    id: "popcorn-caramel",
    name: "Popcorn Caramel Regular",
    description: "Popcorn caramel ukuran regular",
    price: 38000,
    category: "Popcorn"
  },
  {
    id: "popcorn-salted",
    name: "Popcorn Salted Large",
    description: "Popcorn asin ukuran large",
    price: 45000,
    category: "Popcorn"
  },
  {
    id: "coca-cola",
    name: "Coca-Cola Medium",
    description: "Minuman soda ukuran medium",
    price: 22000,
    category: "Minuman"
  },
  {
    id: "iced-lemon-tea",
    name: "Iced Lemon Tea",
    description: "Teh lemon dingin ukuran medium",
    price: 20000,
    category: "Minuman"
  },
  {
    id: "nachos-cheese",
    name: "Nachos Cheese",
    description: "Nachos renyah dengan saus keju",
    price: 35000,
    category: "Snack"
  }
];
