import { Logo } from "@/components/logo";
export default function RecuperarSenhaPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist p-6">
      <div className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-8 text-3xl font-black">Recuperar senha</h1>
        <p className="mt-3 text-sm text-black/60">Enviaremos um link para seu e-mail.</p>
        <form className="mt-6 grid gap-4">
          <input type="email" placeholder="Seu e-mail" className="rounded-xl border px-4 py-3" />
          <button className="rounded-xl bg-festic-500 px-5 py-4 font-black text-white">Enviar link</button>
        </form>
      </div>
    </main>
  );
}
