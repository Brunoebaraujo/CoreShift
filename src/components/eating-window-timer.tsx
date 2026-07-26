"use client";

import { differenceInSeconds } from "date-fns";
import { useEffect, useMemo, useState } from "react";

type EatingWindowTimerProps = {
  startedAt: string;
  endsAt: string;
};

export function EatingWindowTimer({
  startedAt,
  endsAt,
}: EatingWindowTimerProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const data = useMemo(() => {
    const start = new Date(startedAt);
    const end = new Date(endsAt);
    const total = Math.max(1, differenceInSeconds(end, start));
    const remaining = Math.max(0, differenceInSeconds(end, now));

    return {
      remaining,
      progress: Math.min(
        100,
        Math.max(0, ((total - remaining) / total) * 100),
      ),
    };
  }, [startedAt, endsAt, now]);

  const hh = String(Math.floor(data.remaining / 3600)).padStart(2, "0");
  const mm = String(Math.floor((data.remaining % 3600) / 60)).padStart(2, "0");
  const ss = String(data.remaining % 60).padStart(2, "0");
  const isFinished = data.remaining === 0;

  return (
    <div
      className="relative mx-auto flex size-64 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(#65a30d 0 ${data.progress}%, #e5ebe7 ${data.progress}% 100%)`,
      }}
      role="timer"
      aria-label={
        isFinished
          ? "Janela de alimentação encerrada"
          : `${hh} horas, ${mm} minutos e ${ss} segundos restantes na janela de alimentação`
      }
    >
      <div className="flex size-56 flex-col items-center justify-center rounded-full bg-white">
        <span className="text-sm text-muted">
          {isFinished ? "janela encerrada" : "tempo para se alimentar"}
        </span>
        <strong className="mt-2 text-4xl tabular-nums tracking-tight">
          {hh}:{mm}:{ss}
        </strong>
        <span className="mt-2 text-sm font-semibold text-lime-dark">
          {isFinished
            ? "Hora de iniciar o próximo jejum"
            : `${Math.round(data.progress)}% da janela utilizada`}
        </span>
      </div>
    </div>
  );
}
