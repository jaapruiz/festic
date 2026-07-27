import { Logo } from "@/components/logo";

export default function CadastroPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist p-6">
      <div className="card w-full max-w-xl p-8">
        <Logo />
        <h1 className="mt-8 text-3xl font-black">Crie sua conta</h1>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button className="rounded-xl border bg-white px-4 py-3 font-bold">Sou cliente</button>
          <button className="rounded-xl border bg-white px-4 py-3 font-bold">Sou fornecedor</button>
        </div>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <input placeholder="Nome completo" className="rounded-xl border px-4 py-3 md:col-span-2" />
          <input type="email" placeholder="E-mail" className="rounded-xl border px-4 py-3" />
          <input placeholder="WhatsApp" className="rounded-xl border px-4 py-3" />
          <input type="password" placeholder="Senha" className="rounded-xl border px-4 py-3" />
          <input type="password" placeholder="Confirmar senha" className="rounded-xl border px-4 py-3" />
          <button className="rounded-xl bg-festic-500 px-5 py-4 font-black text-white md:col-span-2">Criar conta</button>
        </form>
      </div>
    </main>
  );
}
