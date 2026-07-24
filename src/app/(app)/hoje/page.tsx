import { FastingTimer } from "@/components/fasting-timer";
import { Bell, ChevronRight, PencilLine, Utensils } from "lucide-react";

export default function TodayPage() {
  const now=new Date(); const start=new Date(now.getTime()-8.8*3600000); const end=new Date(start.getTime()+14*3600000);
  return <main className="mx-auto max-w-5xl px-5 py-7 md:px-10 md:py-10">
    <header className="flex items-center justify-between"><div><p className="text-sm text-muted">Sexta-feira, 24 de julho</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Olá, Marina.</h1></div><button aria-label="Notificações" className="grid size-11 place-items-center rounded-full border border-line bg-white"><Bell size={19}/></button></header>
    <section className="card mt-8 p-6 md:p-9">
      <div className="flex items-start justify-between"><div><span className="inline-flex items-center gap-2 text-sm font-semibold text-brand"><i className="size-2 rounded-full bg-brand"/> Em jejum</span><h2 className="mt-2 text-2xl font-semibold">Seu corpo está no ritmo.</h2></div><span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-brand">14:10</span></div>
      <div className="my-9"><FastingTimer startedAt={start.toISOString()} endsAt={end.toISOString()}/></div>
      <div className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-line text-center"><div><p className="text-xs text-muted">Início real</p><strong className="mt-1 block text-lg">20:42</strong></div><div><p className="text-xs text-muted">Previsão</p><strong className="mt-1 block text-lg">10:42</strong></div><div><p className="text-xs text-muted">Duração</p><strong className="mt-1 block text-lg">14h</strong></div></div>
      <button className="mx-auto mt-8 flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 font-semibold text-white hover:bg-brand-dark"><Utensils size={18}/> Encerrar jejum</button>
      <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm"><button className="flex items-center gap-2 text-muted hover:text-brand"><PencilLine size={16}/> Corrigir início</button><button className="flex items-center gap-2 text-muted hover:text-brand">Comi durante o jejum <ChevronRight size={16}/></button></div>
    </section>
    <section className="mt-6 grid gap-4 md:grid-cols-3"><article className="card p-5"><p className="text-sm text-muted">Esta semana</p><strong className="mt-2 block text-3xl">86%</strong><p className="mt-1 text-sm text-brand">6 de 7 ciclos</p></article><article className="card p-5"><p className="text-sm text-muted">Sequência atual</p><strong className="mt-2 block text-3xl">5 dias</strong><p className="mt-1 text-sm text-muted">Consistência, não perfeição.</p></article><article className="card p-5"><p className="text-sm text-muted">Próxima etapa</p><strong className="mt-2 block text-xl">Advanced 16:8</strong><p className="mt-1 text-sm text-muted">Revisão em 12 dias</p></article></section>
  </main>;
}
