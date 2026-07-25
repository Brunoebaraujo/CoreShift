"use client";

import { useActionState } from "react";
import {
  addMeasurementAction,
  type ActionState,
} from "@/application/fasting/actions";

const initialState: ActionState = {};

export function MeasurementForm() {
  const [state, action, pending] = useActionState(addMeasurementAction, initialState);
  return (
    <form action={action} className="mt-5 grid gap-3 sm:grid-cols-3">
      <input name="weight" type="number" step="0.1" min="30" max="400" placeholder="Peso (kg)" className="field !mt-0" />
      <input name="waist" type="number" step="0.1" min="30" max="250" placeholder="Cintura (cm)" className="field !mt-0" />
      <button disabled={pending} className="rounded-xl bg-brand px-4 py-3 font-semibold text-white disabled:opacity-60">
        {pending ? "Salvando…" : "Registrar"}
      </button>
      {state.message && <p className={`text-sm sm:col-span-3 ${state.success ? "text-brand" : "text-rose-700"}`}>{state.message}</p>}
    </form>
  );
}
