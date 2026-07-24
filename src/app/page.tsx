import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock3, RefreshCw, ShieldCheck } from "lucide-react";

const benefits = [
  { icon: Clock3, title: "Horários reais", text: "O cronômetro parte do momento em que você realmente parou de comer." },
  { icon: RefreshCw, title: "Ajustes sem culpa", text: "Preserve a duração, preserve a rotina ou retome no próximo ciclo." },
  { icon: CalendarCheck, title: "Consistência visível", text: "Histórico e métricas mostram tendências, não julgamentos." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight">Core<span className="text-brand">Shift</span></Link>
        <nav className="flex items-center gap-3">
          <Link href="/entrar" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-white">Entrar</Link>
          <Link href="/cadastro" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Criar conta</Link>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-2 md:px-8 md:pb-28 md:pt-24">
        <div>
          <p className="eyebrow mb-5">Seu ritmo. Seu protocolo.</p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-.045em] md:text-7xl">Jejum que se adapta à <span className="text-brand">vida real.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted">Controle sua janela alimentar, ajuste mudanças de horário e desenvolva consistência sem transformar um deslize em abandono.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/cadastro" className="flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white hover:bg-brand-dark">Começar gratuitamente <ArrowRight size={18}/></Link>
            <Link href="/hoje" className="flex items-center justify-center rounded-full border border-line bg-white px-7 py-4 font-semibold hover:border-brand">Ver demonstração</Link>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted"><ShieldCheck size={16}/> Sem dietas, calorias ou promessas irreais.</p>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 -z-10 rounded-full bg-soft blur-3xl"/>
          <div className="card mx-auto max-w-md p-7 md:p-9">
            <div className="flex items-start justify-between">
              <div><p className="text-sm text-muted">Estado atual</p><h2 className="mt-1 text-2xl font-semibold">Em jejum</h2></div>
              <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-brand">14:10</span>
            </div>
            <div className="relative mx-auto my-9 flex size-60 items-center justify-center rounded-full" style={{background:"conic-gradient(#0f766e 0 63%, #e5ebe7 63% 100%)"}}>
              <div className="flex size-52 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-sm text-muted">tempo restante</span>
                <strong className="mt-1 text-4xl tracking-tight">05:11:24</strong>
                <span className="mt-2 text-sm font-medium text-brand">63% concluído</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-line pt-5 text-sm">
              <div><span className="text-muted">Início real</span><strong className="mt-1 block text-lg">20:42</strong></div>
              <div><span className="text-muted">Término previsto</span><strong className="mt-1 block text-lg">10:42</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#173832] px-5 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow !text-lime">Feito para continuar</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">Uma mudança de horário não precisa virar desistência.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {benefits.map(({icon: Icon,title,text}) => <article key={title} className="rounded-3xl border border-white/10 bg-white/5 p-7"><Icon className="text-lime"/><h3 className="mt-8 text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-white/65">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center md:py-32">
        <p className="eyebrow">Protocolo adaptativo</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Você decide como ajustar.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted">Se sua última refeição atrasar, o CoreShift calcula as consequências e apresenta escolhas claras. Nenhuma extensão acontece sem sua confirmação.</p>
        <Link href="/cadastro" className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white">Criar meu protocolo <ArrowRight size={18}/></Link>
      </section>
    </main>
  );
}
