import { addMinutes } from "date-fns";
import { Bell, Clock3, Utensils } from "lucide-react";
import { redirect } from "next/navigation";
import {
  endFastAction,
  startFastAction,
} from "@/application/fasting/actions";
import { getTodayData } from "@/application/fasting/queries";
import { EatingWindowTimer } from "@/components/eating-window-timer";
import { FastingTimer } from "@/components/fasting-timer";

export const dynamic = "force-dynamic";

export default async function TodayPage() {
  const { user, plan, activeCycle, recentCycles } = await getTodayData();
  if (!user?.onboardingCompleted || !plan) redirect("/onboarding");

  const completed = recentCycles.filter((cycle) =>
    ["completed", "completed_adjusted"].includes(cycle.status),
  );
  const adherence =
    recentCycles.length > 0
      ? Math.round(
          recentCycles.reduce(
            (sum, cycle) => sum + Number(cycle.adherencePercentage ?? 0),
            0,
          ) / recentCycles.length,
        )
      : 0;
  const lastCycle = recentCycles[0];
  const eatingWindowStartedAt = lastCycle?.actualEndAt ?? null;
  const eatingWindowEndsAt = eatingWindowStartedAt
    ? addMinutes(
        eatingWindowStartedAt,
        lastCycle.fastingPlan.eatingWindowMinutes,
      )
    : null;
  const hasEatingWindow =
    !activeCycle &&
    eatingWindowStartedAt &&
    eatingWindowEndsAt &&
    eatingWindowEndsAt > new Date();

  return (
    <main className="mx-auto max-w-5xl px-5 py-7 md:px-10 md:py-10">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted">Seu protocolo de hoje</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Olá, {user.name?.split(" ")[0] ?? "você"}.
          </h1>
        </div>
        <span className="grid size-11 place-items-center rounded-full border border-line bg-white">
          <Bell size={19} />
        </span>
      </header>

      {activeCycle?.status === "fasting" && activeCycle.actualStartAt ? (
        <section className="card mt-8 p-6 md:p-9">
          <div className="flex items-start justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
                <i className="size-2 rounded-full bg-brand" /> Em jejum
              </span>
              <h2 className="mt-2 text-2xl font-semibold">Seu ciclo está em andamento.</h2>
            </div>
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-brand">
              {plan.fastingDurationMinutes / 60}:{plan.eatingWindowMinutes / 60}
            </span>
          </div>
          <div className="my-9">
            <FastingTimer
              startedAt={activeCycle.actualStartAt.toISOString()}
              endsAt={activeCycle.plannedEndAt.toISOString()}
            />
          </div>
          <div className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-line text-center">
            <Metric label="Início real" value={formatTime(activeCycle.actualStartAt)} />
            <Metric label="Previsão" value={formatTime(activeCycle.plannedEndAt)} />
            <Metric label="Duração" value={`${activeCycle.plannedDurationMinutes / 60}h`} />
          </div>
          <form action={endFastAction} className="mx-auto mt-8 max-w-sm">
            <input type="hidden" name="intent" value="complete" />
            <button className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 font-semibold text-white hover:bg-brand-dark">
              <Utensils size={18} /> Encerrar jejum
            </button>
          </form>
          <form action={endFastAction} className="mt-4 text-center">
            <input type="hidden" name="intent" value="interrupt" />
            <button className="text-sm text-muted hover:text-brand">
              Comi durante o jejum — registrar interrupção
            </button>
          </form>
        </section>
      ) : hasEatingWindow ? (
        <section className="card mt-8 p-6 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-lime-dark">
                <i className="size-2 rounded-full bg-lime-dark" /> Janela de
                alimentação
              </span>
              <h2 className="mt-2 text-2xl font-semibold">
                Seu jejum terminou. Aproveite sua janela.
              </h2>
              <p className="mt-2 text-sm text-muted">
                A contagem começou no momento em que você encerrou o ciclo.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-3 py-1 text-xs font-bold text-lime-dark">
              <Clock3 size={14} />
              {formatDuration(lastCycle.fastingPlan.eatingWindowMinutes)}
            </span>
          </div>

          <div className="my-9">
            <EatingWindowTimer
              startedAt={eatingWindowStartedAt.toISOString()}
              endsAt={eatingWindowEndsAt.toISOString()}
            />
          </div>

          <div className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-line text-center">
            <Metric
              label="Início da janela"
              value={formatTime(eatingWindowStartedAt)}
            />
            <Metric label="Encerra às" value={formatTime(eatingWindowEndsAt)} />
            <Metric
              label="Duração"
              value={formatDuration(lastCycle.fastingPlan.eatingWindowMinutes)}
            />
          </div>

          <form action={startFastAction} className="mx-auto mt-8 max-w-sm">
            <button className="w-full rounded-full bg-brand px-8 py-4 font-semibold text-white hover:bg-brand-dark">
              Começar próximo jejum
            </button>
          </form>
        </section>
      ) : (
        <section className="card mt-8 p-7 text-center md:p-10">
          <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-brand">
            Janela alimentar
          </span>
          <h2 className="mt-5 text-3xl font-semibold">Comece quando parar de comer.</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            O horário real será salvo no servidor e continuará correto em qualquer dispositivo.
          </p>
          <form action={startFastAction}>
            <button className="mt-7 rounded-full bg-brand px-8 py-4 font-semibold text-white hover:bg-brand-dark">
              Começar jejum agora
            </button>
          </form>
          {recentCycles[0] && (
            <p className="mt-5 text-sm text-muted">
              Último ciclo: {recentCycles[0].actualDurationMinutes ?? 0} minutos ·{" "}
              {Number(recentCycles[0].adherencePercentage ?? 0)}% de aderência
            </p>
          )}
        </section>
      )}

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <Summary label="Aderência recente" value={`${adherence}%`} detail={`${recentCycles.length} ciclos registrados`} />
        <Summary label="Concluídos" value={`${completed.length}`} detail="Consistência, não perfeição." />
        <Summary label="Protocolo atual" value={plan.name} detail={`${plan.fastingDurationMinutes / 60}h de jejum`} />
      </section>
    </main>
  );
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(date);
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder === 0 ? `${hours}h` : `${hours}h ${remainder}min`;
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs text-muted">{label}</p><strong className="mt-1 block text-lg">{value}</strong></div>;
}

function Summary({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <article className="card p-5"><p className="text-sm text-muted">{label}</p><strong className="mt-2 block text-3xl">{value}</strong><p className="mt-1 text-sm text-muted">{detail}</p></article>;
}
