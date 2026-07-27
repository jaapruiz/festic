export type Supplier = {
  id: number;
  name: string;
  category: string;
  city: string;
  rating: number;
  reviews: number;
  priceFrom: number;
  image: string;
  badge?: string;
};

export const categories = [
  { name: "Buffet", icon: "Utensils" },
  { name: "Espaços", icon: "Building2" },
  { name: "Decoração", icon: "Sparkles" },
  { name: "Fotografia", icon: "Camera" },
  { name: "Música", icon: "Music2" },
  { name: "Bolos e doces", icon: "CakeSlice" },
  { name: "Recreação", icon: "PartyPopper" },
  { name: "Churrasco", icon: "Flame" }
];

export const suppliers: Supplier[] = [
  {
    id: 1,
    name: "Villa Toscana Eventos",
    category: "Espaços",
    city: "São Paulo",
    rating: 4.9,
    reviews: 184,
    priceFrom: 2500,
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=80",
    badge: "Mais contratado"
  },
  {
    id: 2,
    name: "Doce Encanto Festas",
    category: "Bolos e doces",
    city: "São Paulo",
    rating: 4.8,
    reviews: 126,
    priceFrom: 390,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    name: "Luz & Memória Fotografia",
    category: "Fotografia",
    city: "Guarulhos",
    rating: 5.0,
    reviews: 91,
    priceFrom: 1200,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    badge: "Fornecedor Fundador"
  },
  {
    id: 4,
    name: "Brasa Premium",
    category: "Churrasco",
    city: "São Paulo",
    rating: 4.7,
    reviews: 76,
    priceFrom: 850,
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=80"
  }
];
