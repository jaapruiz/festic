import { DashboardShell } from "@/components/dashboard-shell";
export default function FornecedorPage() {
  return (
    <DashboardShell title="Painel do fornecedor" role="Fornecedor Fundador">
      <div className="grid gap-5 md:grid-cols-4">
        {[
          ["Novos pedidos", "4"],
          ["Receita estimada", "R$ 8.450"],
          ["Visualizações", "1.284"],
          ["Avaliação", "4,9"]
        ].map(([label, value]) => (
          <div key={label} className="card p-6">
            <div className="text-sm text-black/55">{label}</div>
            <div className="mt-2 text-3xl font-black">{value}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card p-6"><h2 className="text-xl font-black">Pedidos recentes</h2><p className="mt-3 text-black/60">Lista demonstrativa de solicitações e contratações.</p></div>
        <div className="card p-6"><h2 className="text-xl font-black">Minha assinatura</h2><p className="mt-3 text-black/60">Período gratuito ativo.</p></div>
      </div>
    </DashboardShell>
  );
}
