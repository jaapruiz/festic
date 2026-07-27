import { Logo } from "@/components/logo";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist p-6">
      <div className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-8 text-3xl font-black">Entrar</h1>
        <p className="mt-2 text-sm text-black/60">Acesse sua conta FESTIC.</p>
        <form className="mt-8 grid gap-4">
          <input type="email" placeholder="E-mail" className="rounded-xl border px-4 py-3" />
          <input type="password" placeholder="Senha" className="rounded-xl border px-4 py-3" />
          <button className="rounded-xl bg-festic-500 px-5 py-4 font-black text-white">Entrar</button>
        </form>
        <div className="mt-6 flex justify-between text-sm">
          <a href="/recuperar-senha" className="font-bold text-festic-700">Esqueci minha senha</a>
          <a href="/cadastro" className="font-bold">Criar conta</a>
        </div>
      </div>
    </main>
  );
}
