import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import type { Supplier } from "@/lib/mock-data";

export function SupplierCard({ supplier }: { supplier: Supplier }) {
  return (
    <a href={`/marketplace/${supplier.id}`} className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative h-52 overflow-hidden">
        <Image src={supplier.image} alt={supplier.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
        {supplier.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-xs font-black text-festic-700 shadow">
            {supplier.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="text-xs font-bold uppercase tracking-wide text-festic-600">{supplier.category}</div>
        <h3 className="mt-2 text-lg font-black">{supplier.name}</h3>
        <div className="mt-3 flex items-center justify-between text-sm text-black/60">
          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{supplier.city}</span>
          <span className="flex items-center gap-1 font-bold text-black"><Star className="h-4 w-4 fill-current text-amber-400" />{supplier.rating}</span>
        </div>
        <div className="mt-5 border-t pt-4 text-sm">
          A partir de <strong className="text-base">R$ {supplier.priceFrom.toLocaleString("pt-BR")}</strong>
        </div>
      </div>
    </a>
  );
}
