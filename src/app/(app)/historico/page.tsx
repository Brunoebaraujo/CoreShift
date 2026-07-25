import { getHistoryData } from "@/application/fasting/queries";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = {
  fasting: "Em andamento",
  completed: "Concluído",
  completed_adjusted: "Ajustado",
  ended_early: "Encerrado antes",
  interrupted: "Interrompido",
  missed: "Não iniciado",
  cancelled: "Cancelado",
};

export default async function HistoryPage() {
  const cycles = await getHistoryData();
  return (
    <main className="mx-auto max-w-5xl px-5 py-8 md:px-10">
      <p className="eyebrow">Seus ciclos</p>
      <h1 className="mt-2 text-3xl font-semibold">Histórico</h1>
      <section className="card mt-7 overflow-hidden">
        {cycles.length === 0 ? (
          <div className="p-10 text-center text-muted">
            Seu primeiro ciclo aparecerá aqui.
          </div>
        ) : (
          cycles.map((cycle) => (
            <article
              key={cycle.id}
              className="grid grid-cols-[1fr_auto] items-center border-b border-line p-5 last:border-0 md:grid-cols-[1fr_1fr_auto]"
            >
              <div>
                <strong>
                  {new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium" }).format(
                    cycle.plannedStartAt,
                  )}
                </strong>
                <p className="mt-1 text-sm text-muted">
                  {formatTime(cycle.actualStartAt)} → {formatTime(cycle.actualEndAt)} ·{" "}
                  {cycle.fastingPlan.name}
                </p>
              </div>
              <strong className="hidden md:block">
                {cycle.actualDurationMinutes ?? 0} min ·{" "}
                {Number(cycle.adherencePercentage ?? 0)}%
              </strong>
              <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-brand">
                {statusLabels[cycle.status] ?? cycle.status}
              </span>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

function formatTime(date: Date | null) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(date);
}
