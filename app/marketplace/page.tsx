import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SupplierCard } from "@/components/supplier-card";
import { suppliers } from "@/lib/mock-data";
import { Filter, Search } from "lucide-react";

export default function MarketplacePage() {
  return (
    <>
      <Header />
      <main className="bg-mist py-12">
        <div className="container-page">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px_auto]">
              <input placeholder="CEP ou cidade" className="rounded-2xl border px-4 py-3" />
              <select className="rounded-2xl border px-4 py-3">
                <option>Todas as categorias</option>
                <option>Buffet</option>
                <option>Espaços</option>
                <option>Fotografia</option>
              </select>
              <select className="rounded-2xl border px-4 py-3">
                <option>Até 25 km</option>
                <option>Até 50 km</option>
              </select>
              <button className="flex items-center justify-center gap-2 rounded-2xl bg-festic-500 px-5 py-3 font-black text-white">
                <Search className="h-5 w-5" /> Buscar
              </button>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black">Fornecedores</h1>
              <p className="mt-2 text-black/60">Encontre profissionais para cada etapa do seu evento.</p>
            </div>
            <button className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 font-bold"><Filter className="h-4 w-4" /> Filtros</button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {suppliers.concat(suppliers).map((supplier, index) => (
              <SupplierCard key={`${supplier.id}-${index}`} supplier={supplier} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
