import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Sparkles } from "lucide-react";

export default function MonteSeuEventoPage() {
  return (
    <>
      <Header />
      <main className="gradient-hero py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black text-festic-700">Planejador inteligente</span>
            <h1 className="mt-6 text-5xl font-black leading-tight">Conte sobre seu evento. A FESTIC organiza o restante.</h1>
            <p className="mt-6 text-lg leading-8 text-black/60">
              Informe o tipo de evento, data, local, convidados e orçamento para receber uma composição inicial.
            </p>
          </div>
          <form className="card grid gap-5 p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold">Tipo do evento
                <select className="rounded-xl border px-4 py-3"><option>Aniversário</option><option>Casamento</option><option>Corporativo</option></select>
              </label>
              <label className="grid gap-2 text-sm font-bold">Data
                <input type="date" className="rounded-xl border px-4 py-3" />
              </label>
              <label className="grid gap-2 text-sm font-bold">CEP
                <input placeholder="00000-000" className="rounded-xl border px-4 py-3" />
              </label>
              <label className="grid gap-2 text-sm font-bold">Convidados
                <input type="number" placeholder="60" className="rounded-xl border px-4 py-3" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-bold">Orçamento total
              <input type="number" placeholder="R$ 8.000" className="rounded-xl border px-4 py-3" />
            </label>
            <label className="grid gap-2 text-sm font-bold">Preferências
              <textarea rows={4} placeholder="Tema, estilo, cores e observações" className="rounded-xl border px-4 py-3" />
            </label>
            <button type="button" className="flex items-center justify-center gap-2 rounded-xl bg-festic-500 px-5 py-4 font-black text-white">
              <Sparkles className="h-5 w-5" /> Montar meu evento
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
