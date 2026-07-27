import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CategoryGrid } from "@/components/category-grid";
import { SupplierCard } from "@/components/supplier-card";
import { suppliers } from "@/lib/mock-data";
import { ArrowRight, CheckCircle2, Search, ShieldCheck, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="gradient-hero border-b border-black/5">
          <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
            <div>
              <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black text-festic-700 shadow-sm">
                O marketplace brasileiro de eventos
              </span>
              <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
                Seu evento completo, em um só lugar.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-black/60">
                Encontre buffet, espaço, decoração, fotografia, música e muito mais. Compare, monte e contrate com segurança.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/monte-seu-evento" className="inline-flex items-center gap-2 rounded-2xl bg-festic-500 px-6 py-4 font-black text-white">
                  <Sparkles className="h-5 w-5" /> Monte seu evento
                </a>
                <a href="/marketplace" className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-6 py-4 font-black">
                  Ver fornecedores <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="card p-6 md:p-8">
              <h2 className="text-xl font-black">Encontre fornecedores perto de você</h2>
              <form action="/marketplace" className="mt-6 grid gap-4">
                <input name="cep" placeholder="Digite seu CEP" className="rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-festic-500" />
                <select name="tipo" className="rounded-2xl border border-black/10 px-5 py-4 outline-none focus:border-festic-500">
                  <option>Qual tipo de evento?</option>
                  <option>Aniversário</option>
                  <option>Casamento</option>
                  <option>Infantil</option>
                  <option>Corporativo</option>
                </select>
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-festic-500 px-5 py-4 font-black text-white">
                  <Search className="h-5 w-5" /> Buscar fornecedores
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="container-page py-20">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-sm font-black uppercase tracking-wider text-festic-600">Categorias</span>
              <h2 className="mt-2 text-3xl font-black">Tudo para o seu evento</h2>
            </div>
          </div>
          <div className="mt-8"><CategoryGrid /></div>
        </section>

        <section className="bg-mist py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-sm font-black uppercase tracking-wider text-festic-600">Destaques</span>
                <h2 className="mt-2 text-3xl font-black">Fornecedores recomendados</h2>
              </div>
              <a href="/marketplace" className="font-bold text-festic-700">Ver todos →</a>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {suppliers.map((supplier) => <SupplierCard key={supplier.id} supplier={supplier} />)}
            </div>
          </div>
        </section>

        <section className="container-page py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              [CheckCircle2, "Escolha com confiança", "Perfis, avaliações e informações claras para você comparar."],
              [ShieldCheck, "Contratação segura", "Fluxo preparado para pagamentos, pedidos e suporte."],
              [Sparkles, "Evento inteligente", "A FESTIC ajuda a organizar tudo conforme seu orçamento."]
            ].map(([Icon, title, text]) => {
              const C = Icon as typeof CheckCircle2;
              return (
                <div key={String(title)} className="rounded-3xl border border-black/5 p-8">
                  <C className="h-8 w-8 text-festic-500" />
                  <h3 className="mt-5 text-xl font-black">{String(title)}</h3>
                  <p className="mt-3 leading-7 text-black/60">{String(text)}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
