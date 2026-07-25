"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  loginAction,
  signupAction,
  type AuthFormState,
} from "@/application/auth/actions";

const initialState: AuthFormState = {};

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const action = mode === "login" ? loginAction : signupAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="card w-full max-w-md p-7">
      <Link href="/" className="text-xl font-bold">
        Core<span className="text-brand">Shift</span>
      </Link>
      <p className="eyebrow mt-10">
        {mode === "login" ? "Acesso pessoal" : "Primeiro acesso"}
      </p>
      <h1 className="mt-2 text-3xl font-semibold">
        {mode === "login" ? "Que bom ter você de volta." : "Crie sua conta pessoal."}
      </h1>
      {mode === "signup" && (
        <label className="mt-7 block text-sm font-medium">
          Nome
          <input
            name="name"
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-line px-4 py-3"
          />
          {state.errors?.name?.map((error) => (
            <span key={error} className="mt-1 block text-xs text-rose-700">
              {error}
            </span>
          ))}
        </label>
      )}
      <label className={`${mode === "login" ? "mt-7" : "mt-4"} block text-sm font-medium`}>
        E-mail
        <input
          name="email"
          type="email"
          autoComplete="email"
          className="mt-2 w-full rounded-xl border border-line px-4 py-3"
        />
        {state.errors?.email?.map((error) => (
          <span key={error} className="mt-1 block text-xs text-rose-700">
            {error}
          </span>
        ))}
      </label>
      <label className="mt-4 block text-sm font-medium">
        Senha
        <input
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          className="mt-2 w-full rounded-xl border border-line px-4 py-3"
        />
        {state.errors?.password?.map((error) => (
          <span key={error} className="mt-1 block text-xs text-rose-700">
            {error}
          </span>
        ))}
      </label>
      {state.message && (
        <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-800">
          {state.message}
        </p>
      )}
      <button
        disabled={pending}
        className="mt-6 w-full rounded-full bg-brand px-6 py-3.5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Aguarde…" : mode === "login" ? "Entrar" : "Criar conta"}
      </button>
      <p className="mt-6 text-center text-sm text-muted">
        {mode === "login" ? (
          <>
            Primeiro acesso?{" "}
            <Link href="/cadastro" className="font-semibold text-brand">
              Criar conta
            </Link>
          </>
        ) : (
          <>
            Já criou sua conta?{" "}
            <Link href="/entrar" className="font-semibold text-brand">
              Entrar
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
