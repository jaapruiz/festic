import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export default function PrivacidadePage() {
  return (
    <>
      <Header />
      <main className="container-page py-16">
        <h1 className="text-4xl font-black">Política de Privacidade</h1>
        <p className="mt-6 max-w-4xl leading-8 text-black/65">Documento inicial alinhado à LGPD. Deve ser revisado antes da operação real.</p>
      </main>
      <Footer />
    </>
  );
}
