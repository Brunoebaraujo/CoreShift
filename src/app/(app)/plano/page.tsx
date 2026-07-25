import { redirect } from "next/navigation";
import { getPlanData } from "@/application/fasting/queries";

export const dynamic = "force-dynamic";

export default async function PlanPage() {
  const plan = await getPlanData();
  if (!plan) redirect("/onboarding");
  return (
    <main className="mx-auto max-w-5xl px-5 py-8 md:px-10">
      <p className="eyebrow">Protocolo</p>
      <h1 className="mt-2 text-3xl font-semibold">Seu plano atual</h1>
      <section className="card mt-7 p-7">
        <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-brand">
          Ativo
        </span>
        <h2 className="mt-5 text-3xl font-semibold">{plan.name}</h2>
        <strong className="mt-2 block text-5xl text-brand">
          {plan.fastingDurationMinutes / 60}:{plan.eatingWindowMinutes / 60}
        </strong>
        <div className="mt-8 grid gap-5 border-t border-line pt-6 text-sm sm:grid-cols-3">
          <div><p className="text-muted">Última refeição</p><strong className="mt-1 block text-lg">{plan.plannedEatingEndTime}</strong></div>
          <div><p className="text-muted">Dias ativos</p><strong className="mt-1 block text-lg">{plan.weekdays.length} por semana</strong></div>
          <div><p className="text-muted">Ajustes</p><strong className="mt-1 block text-lg">{plan.adjustmentPreference === "ASK_ALWAYS" ? "Perguntar sempre" : "Preferência salva"}</strong></div>
        </div>
      </section>
    </main>
  );
}
