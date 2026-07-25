"use client";

import { useActionState, useState } from "react";
import {
  completeOnboardingAction,
  type ActionState,
} from "@/application/fasting/actions";

const initialState: ActionState = {};

export function OnboardingForm() {
  const [experience, setExperience] = useState("NEVER");
  const suggested =
    experience === "ADVANCED" ? 960 : experience === "INTERMEDIATE" ? 840 : 720;
  const [state, action, pending] = useActionState(
    completeOnboardingAction,
    initialState,
  );

  return (
    <form action={action} className="card mt-10 p-7">
      <p className="eyebrow">Conheça seu ritmo</p>
      <h1 className="mt-2 text-3xl font-semibold">Como é sua rotina hoje?</h1>
      <p className="mt-3 text-muted">
        Esses dados ficam na sua conta e podem ser alterados depois.
      </p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <Field label="Data de nascimento">
          <input name="birthDate" type="date" required className="field" />
        </Field>
        <Field label="Fuso horário">
          <select name="timezone" defaultValue="America/Sao_Paulo" className="field">
            <option value="America/Sao_Paulo">São Paulo</option>
            <option value="America/Manaus">Manaus</option>
            <option value="America/Recife">Recife</option>
            <option value="America/Fortaleza">Fortaleza</option>
          </select>
        </Field>
        <Field label="Altura (cm)">
          <input name="height" type="number" min="100" max="250" required className="field" />
        </Field>
        <Field label="Peso atual (kg)">
          <input name="currentWeight" type="number" step="0.1" min="30" max="400" required className="field" />
        </Field>
        <Field label="Última refeição habitual">
          <input name="habitualEatingEndTime" type="time" defaultValue="20:00" required className="field" />
        </Field>
        <Field label="Primeira refeição habitual">
          <input name="habitualEatingStartTime" type="time" defaultValue="08:00" required className="field" />
        </Field>
        <Field label="Treinos por semana">
          <input name="weeklyTrainingFrequency" type="number" defaultValue="0" min="0" max="14" required className="field" />
        </Field>
        <Field label="Horário habitual de treino">
          <input name="habitualTrainingTime" type="time" className="field" />
        </Field>
      </div>
      <Field label="Objetivo principal" className="mt-4">
        <select name="primaryGoal" className="field">
          <option value="REDUCE_BODY_FAT">Reduzir gordura corporal</option>
          <option value="ORGANIZE_MEALS">Organizar horários alimentares</option>
          <option value="REDUCE_NIGHT_EATING">Reduzir alimentação noturna</option>
          <option value="IMPROVE_CONSISTENCY">Melhorar consistência</option>
          <option value="MAINTAIN_WEIGHT">Manter peso</option>
        </select>
      </Field>
      <Field label="Experiência com jejum" className="mt-4">
        <select
          name="fastingExperience"
          value={experience}
          onChange={(event) => setExperience(event.target.value)}
          className="field"
        >
          <option value="NEVER">Nunca pratiquei</option>
          <option value="BEGINNER">Iniciante</option>
          <option value="INTERMEDIATE">Intermediário</option>
          <option value="ADVANCED">Avançado</option>
        </select>
      </Field>
      <div className="mt-6 rounded-2xl bg-soft p-5">
        <p className="text-sm text-muted">Sugestão inicial editável</p>
        <select
          name="fastingDurationMinutes"
          key={suggested}
          defaultValue={suggested}
          className="mt-2 rounded-xl border border-line bg-white px-4 py-2 text-xl font-semibold text-brand"
        >
          <option value="720">Foundation 12:12</option>
          <option value="840">Progress 14:10</option>
          <option value="960">Advanced 16:8</option>
        </select>
        <p className="mt-2 text-sm text-muted">
          Isto não é diagnóstico nem recomendação médica.
        </p>
      </div>
      {state.message && (
        <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-800">
          {state.message}
        </p>
      )}
      <button
        disabled={pending}
        className="mt-7 w-full rounded-full bg-brand px-6 py-3.5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Salvando…" : "Salvar meu protocolo"}
      </button>
    </form>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm font-medium ${className}`}>
      {label}
      {children}
    </label>
  );
}
