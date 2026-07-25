import { getCurrentUser } from "@/application/auth/dal";
import { logoutAction } from "@/application/auth/actions";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const user = await getCurrentUser();
  return (
    <main className="mx-auto max-w-3xl px-5 py-8 md:px-10">
      <p className="eyebrow">Preferências</p>
      <h1 className="mt-2 text-3xl font-semibold">Configurações</h1>
      <section className="card mt-7 divide-y divide-line">
        <Row label="Conta autorizada" value={user.email} />
        <Row label="Fuso horário" value={user.timezone} />
        <Row label="Idioma" value="Português (Brasil)" />
        <Row label="Status do perfil" value={user.onboardingCompleted ? "Configurado" : "Pendente"} />
      </section>
      <form action={logoutAction}>
        <button className="mt-6 rounded-full border border-line bg-white px-6 py-3 font-semibold text-rose-700">
          Sair da conta
        </button>
      </form>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between p-5"><span className="font-medium">{label}</span><span className="text-sm text-muted">{value}</span></div>;
}
