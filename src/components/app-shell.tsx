import Link from "next/link";
import { BarChart3, CalendarDays, CircleUserRound, Clock3, Settings2, Sparkles } from "lucide-react";

const items = [
  { href:"/hoje", label:"Hoje", icon:Clock3 },
  { href:"/historico", label:"Histórico", icon:CalendarDays },
  { href:"/evolucao", label:"Evolução", icon:BarChart3 },
  { href:"/plano", label:"Plano", icon:Sparkles },
  { href:"/configuracoes", label:"Ajustes", icon:Settings2 },
];

export function AppShell({children,userName}:{children:React.ReactNode;userName:string}) {
  return <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
    <aside className="hidden border-r border-line bg-white p-6 md:flex md:flex-col">
      <Link href="/" className="text-xl font-bold">Core<span className="text-brand">Shift</span></Link>
      <nav className="mt-12 space-y-2">{items.map(({href,label,icon:Icon})=><Link key={href} href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted hover:bg-soft hover:text-brand"><Icon size={19}/>{label}</Link>)}</nav>
      <div className="mt-auto flex items-center gap-3 border-t border-line pt-5"><div className="grid size-9 place-items-center rounded-full bg-soft"><CircleUserRound size={20}/></div><div><p className="text-sm font-semibold">{userName}</p><p className="text-xs text-muted">Conta pessoal</p></div></div>
    </aside>
    <div className="pb-24 md:pb-0">{children}</div>
    <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-line bg-white/95 px-2 py-2 backdrop-blur md:hidden">{items.map(({href,label,icon:Icon})=><Link key={href} href={href} className="flex min-w-14 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] text-muted"><Icon size={20}/>{label}</Link>)}</nav>
  </div>
}
