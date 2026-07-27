import { DashboardShell } from "@/components/dashboard-shell";
export default function AdminPage() {
  return (
    <DashboardShell title="Administração FESTIC" role="Administrador">
      <div className="grid gap-5 md:grid-cols-4">
        {[
          ["Clientes", "1.240"],
          ["Fornecedores", "328"],
          ["Pedidos", "412"],
          ["GMV", "R$ 286 mil"]
        ].map(([label, value]) => (
          <div key={label} className="card p-6">
            <div className="text-sm text-black/55">{label}</div>
            <div className="mt-2 text-3xl font-black">{value}</div>
          </div>
        ))}
      </div>
      <div className="card mt-6 p-6">
        <h2 className="text-xl font-black">Fila de aprovação</h2>
        <p className="mt-3 text-black/60">Fornecedores aguardando análise, denúncias e pendências.</p>
      </div>
    </DashboardShell>
  );
}
