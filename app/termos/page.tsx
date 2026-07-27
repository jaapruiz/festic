import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export default function TermosPage() {
  return (
    <>
      <Header />
      <main className="container-page py-16 prose max-w-4xl">
        <h1 className="text-4xl font-black">Termos de Uso</h1>
        <p className="mt-6 leading-8 text-black/65">Documento inicial. Antes do lançamento comercial, revise com apoio jurídico especializado.</p>
      </main>
      <Footer />
    </>
  );
}
