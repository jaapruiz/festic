import { Logo } from "@/components/logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <a href="/marketplace">Fornecedores</a>
          <a href="/monte-seu-evento">Monte seu evento</a>
          <a href="/fornecedor">Sou fornecedor</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="/login" className="rounded-xl border border-black/10 px-5 py-3 text-sm font-bold">Entrar</a>
          <a href="/cadastro" className="rounded-xl bg-festic-500 px-5 py-3 text-sm font-bold text-white">Criar conta</a>
        </div>
      </div>
    </header>
  );
}
