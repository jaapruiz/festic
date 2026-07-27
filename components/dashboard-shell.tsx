import { Logo } from "@/components/logo";

export function DashboardShell({
  title,
  role,
  children
}: {
  title: string;
  role: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-mist">
      <div className="border-b bg-white">
        <div className="container-page flex h-20 items-center justify-between">
          <Logo />
          <span className="rounded-full bg-festic-50 px-4 py-2 text-sm font-bold text-festic-700">{role}</span>
        </div>
      </div>
      <main className="container-page py-10">
        <h1 className="text-3xl font-black">{title}</h1>
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}
