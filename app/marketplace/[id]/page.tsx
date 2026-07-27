import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { suppliers } from "@/lib/mock-data";
import { MapPin, Star } from "lucide-react";

export default async function SupplierProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supplier = suppliers.find((item) => String(item.id) === id);
  if (!supplier) notFound();

  return (
    <>
      <Header />
      <main className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr]">
          <div>
            <div className="relative h-[420px] overflow-hidden rounded-3xl">
              <Image src={supplier.image} alt={supplier.name} fill className="object-cover" />
            </div>
            <div className="mt-8">
              <div className="text-sm font-black uppercase tracking-wide text-festic-600">{supplier.category}</div>
              <h1 className="mt-2 text-4xl font-black">{supplier.name}</h1>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-black/60">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {supplier.city}</span>
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-current text-amber-400" /> {supplier.rating} ({supplier.reviews} avaliações)</span>
              </div>
              <p className="mt-8 max-w-3xl leading-8 text-black/65">
                Perfil demonstrativo do fornecedor. Aqui entrarão descrição, portfólio, serviços, disponibilidade, avaliações e políticas.
              </p>
            </div>
          </div>
          <aside className="card h-fit p-7">
            <h2 className="text-xl font-black">Solicite ou contrate</h2>
            <p className="mt-3 text-sm text-black/60">A partir de R$ {supplier.priceFrom.toLocaleString("pt-BR")}</p>
            <div className="mt-6 grid gap-3">
              <input type="date" className="rounded-xl border px-4 py-3" />
              <input placeholder="Quantidade de convidados" className="rounded-xl border px-4 py-3" />
              <button className="rounded-xl bg-festic-500 px-5 py-4 font-black text-white">Adicionar ao evento</button>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
