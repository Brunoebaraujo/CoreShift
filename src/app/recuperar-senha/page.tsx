import Link from "next/link";

export default function RecoverPassword() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form className="card w-full max-w-md p-7">
        <Link href="/" className="text-xl font-bold">
          Core<span className="text-brand">Shift</span>
        </Link>
        <h1 className="mt-10 text-3xl font-semibold">Recupere seu acesso.</h1>
        <p className="mt-2 leading-6 text-muted">
          Se o e-mail estiver cadastrado, enviaremos as próximas instruções.
        </p>
        <label className="mt-7 block text-sm font-medium">
          E-mail
          <input
            type="email"
            className="mt-2 w-full rounded-xl border border-line px-4 py-3"
          />
        </label>
        <button className="mt-6 w-full rounded-full bg-brand px-6 py-3.5 font-semibold text-white">
          Enviar instruções
        </button>
        <Link href="/entrar" className="mt-5 block text-center text-sm text-brand">
          Voltar para o login
        </Link>
      </form>
    </main>
  );
}
