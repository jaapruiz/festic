import {
  Utensils, Building2, Sparkles, Camera, Music2, CakeSlice, PartyPopper, Flame
} from "lucide-react";
import { categories } from "@/lib/mock-data";

const icons = { Utensils, Building2, Sparkles, Camera, Music2, CakeSlice, PartyPopper, Flame };

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
      {categories.map((category) => {
        const Icon = icons[category.icon as keyof typeof icons];
        return (
          <a key={category.name} href={`/marketplace?categoria=${encodeURIComponent(category.name)}`}
             className="rounded-2xl border border-black/5 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
            <Icon className="mx-auto h-6 w-6 text-festic-500" />
            <div className="mt-3 text-sm font-bold">{category.name}</div>
          </a>
        );
      })}
    </div>
  );
}
