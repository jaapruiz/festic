import { DashboardShell } from "@/components/dashboard-shell";
export default function ClientePage() {
  return (
    <DashboardShell title="Meu painel" role="Cliente">
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ["Eventos ativos", "2"],
          ["Favoritos", "8"],
          ["Pedidos", "3"]
        ].map(([label, value]) => (
          <div key={label} className="card p-6">
            <div className="text-sm text-black/55">{label}</div>
            <div className="mt-2 text-4xl font-black">{value}</div>
          </div>
        ))}
      </div>
      <div className="card mt-6 p-6">
        <h2 className="text-xl font-black">Próximo evento</h2>
        <p className="mt-3 text-black/60">Aniversário • 60 convidados • São Paulo</p>
      </div>
    </DashboardShell>
  );
}
