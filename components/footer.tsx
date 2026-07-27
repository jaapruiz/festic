import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 bg-[#161522] text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 max-w-md text-sm leading-6 text-white/65">
            O marketplace brasileiro para encontrar fornecedores, montar e contratar tudo para o seu evento.
          </p>
        </div>
        <div>
          <h3 className="font-bold">FESTIC</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/65">
            <a href="/marketplace">Fornecedores</a>
            <a href="/monte-seu-evento">Monte seu evento</a>
            <a href="/fornecedor">Seja fornecedor</a>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Legal</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/65">
            <a href="/termos">Termos de uso</a>
            <a href="/privacidade">Privacidade</a>
            <a href="mailto:contato@festic.com.br">Contato</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
