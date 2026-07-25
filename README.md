# CoreShift

Aplicação web responsiva para controle de protocolos de jejum intermitente. O princípio do produto é adaptar o protocolo à vida real sem transformar mudanças de horário em culpa.

## Estado atual

O MVP pessoal inclui:

- landing page em português do Brasil;
- cadastro limitado ao `OWNER_EMAIL` e login com Auth.js;
- sessão segura e autorização próxima ao banco;
- onboarding persistido e criação transacional do protocolo;
- cronômetro derivado de timestamps persistidos;
- início, término e interrupção de ciclos;
- garantia no PostgreSQL de somente um ciclo ativo por usuário;
- histórico, métricas e medições reais;
- navegação responsiva;
- motor adaptativo puro e máquina de estados;
- migration inicial, seed local, Docker Compose e CI.

Web Push, recuperação de senha por e-mail, correção avançada de ciclos, progressão completa e testes E2E permanecem no roadmap.

## Stack e arquitetura

Next.js 16, React 19, TypeScript estrito, Tailwind CSS 4, Prisma, PostgreSQL, Auth.js, Zod, date-fns, Vitest e Playwright.

```text
src/
  app/                 rotas, layouts e endpoint Auth.js
  application/         Server Actions, autorização e consultas
  components/          interface reutilizável
  domain/fasting/      regras puras e máquina de estados
  infrastructure/      cliente Prisma server-only
prisma/
  migrations/          evolução reproduzível do banco
  schema.prisma        modelo relacional
  seed.ts              conta de desenvolvimento
```

Toda mutação valida entrada, verifica a sessão e limita consultas ao `userId` autenticado.

## Desenvolvimento local no Windows

```bat
cd /d C:\Projetos\CoreShift
npm install
copy .env.example .env
docker compose up -d
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Acesse `http://localhost:3000`. O seed usa `demo@coreshift.local` e `CoreShiftDemo!2026` quando as variáveis pessoais não estão preenchidas. O seed é bloqueado em produção.

## Variáveis

```env
DATABASE_URL=
AUTH_SECRET=
OWNER_EMAIL=
OWNER_INITIAL_PASSWORD=
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`OWNER_EMAIL` é a única conta aceita. `OWNER_INITIAL_PASSWORD` é usado somente pelo seed local. Nunca salve valores reais no repositório.

## Publicação funcional na Vercel

1. Em **Storage**, conecte PostgreSQL via Prisma Postgres, Neon ou Supabase.
2. Confirme que `DATABASE_URL` foi criada para Production e Preview.
3. Em **Environment Variables**, adicione:
   - `OWNER_EMAIL`: seu único e-mail autorizado;
   - `AUTH_SECRET`: chave aleatória longa;
   - `NEXTAUTH_URL`: `https://core-shift-ten.vercel.app`;
   - `NEXT_PUBLIC_APP_URL`: a mesma URL.
4. Em **Build & Development Settings**, defina o Build Command como
   `npm run vercel-build`. Esse comando aplica somente migrations pendentes
   antes do build.
5. Faça um novo deploy.
6. Acesse `/cadastro` uma única vez para criar a conta pessoal.

Depois que a conta existir, nenhum outro cadastro é aceito.

## Qualidade

```bat
npm run lint
npm run typecheck
npm test
npm run build
```

## Regras centrais

- protocolos entre 10 e 16 horas;
- datas persistidas em UTC;
- nenhum prolongamento sem confirmação;
- aderência limitada a 100%;
- somente um ciclo ativo;
- interrupções preservadas no histórico;
- nenhuma rota privada retorna dados de outro usuário.

## Roadmap

1. rate limiting persistente e recuperação de senha por e-mail;
2. correção manual auditável e escolhas adaptativas completas;
3. progressão por etapas;
4. central de notificações e Web Push;
5. exportação e exclusão de dados;
6. testes E2E completos;
7. revisão final de segurança e acessibilidade.

Calorias, reconhecimento de alimentos, IA, rede social e wearables estão fora do escopo da v1.
