import { getEvolutionData } from "@/application/fasting/queries";
import { MeasurementForm } from "@/components/measurement-form";

export const dynamic = "force-dynamic";

export default async function EvolutionPage() {
  const { measurements, completedThisWeek, completedThisMonth } =
    await getEvolutionData();
  const latest = measurements[0];
  const averageAdherence = (cycles: typeof completedThisMonth) =>
    cycles.length
      ? Math.round(
          cycles.reduce((sum, cycle) => sum + Number(cycle.adherencePercentage ?? 0), 0) /
            cycles.length,
        )
      : 0;

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 md:px-10">
      <p className="eyebrow">Tendências</p>
      <h1 className="mt-2 text-3xl font-semibold">Evolução</h1>
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <Stat label="Peso atual" value={latest?.weight ? `${latest.weight} kg` : "—"} />
        <Stat label="Cintura" value={latest?.waist ? `${latest.waist} cm` : "—"} />
        <Stat label="Aderência mensal" value={`${averageAdherence(completedThisMonth)}%`} />
      </div>
      <section className="card mt-6 p-6">
        <h2 className="text-xl font-semibold">Nova medição</h2>
        <p className="mt-1 text-sm text-muted">Informe peso, cintura ou ambos.</p>
        <MeasurementForm />
      </section>
      <section className="card mt-6 overflow-hidden">
        <div className="border-b border-line p-5">
          <h2 className="text-xl font-semibold">Registros</h2>
          <p className="mt-1 text-sm text-muted">
            Aderência semanal: {averageAdherence(completedThisWeek)}%
          </p>
        </div>
        {measurements.length === 0 ? (
          <p className="p-8 text-center text-muted">Nenhuma medição registrada.</p>
        ) : (
          measurements.map((measurement) => (
            <div key={measurement.id} className="flex justify-between border-b border-line p-5 last:border-0">
              <span>{new Intl.DateTimeFormat("pt-BR").format(measurement.measuredAt)}</span>
              <strong>
                {measurement.weight ? `${measurement.weight} kg` : ""}
                {measurement.weight && measurement.waist ? " · " : ""}
                {measurement.waist ? `${measurement.waist} cm` : ""}
              </strong>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <article className="card p-5"><p className="text-sm text-muted">{label}</p><strong className="mt-2 block text-3xl">{value}</strong></article>;
}
