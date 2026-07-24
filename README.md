# CoreShift

Aplicação web responsiva para controle de protocolos de jejum intermitente. O princípio do produto é simples: adaptar o protocolo à vida real sem transformar mudanças de horário em culpa ou punição.

## Estado atual

Esta branch contém a fundação navegável da v1:

- landing page em português do Brasil;
- telas de cadastro, login e onboarding;
- dashboard responsivo com cronômetro derivado de timestamps;
- histórico, evolução corporal, plano gradual e configurações;
- navegação inferior no mobile e sidebar no desktop;
- motor adaptativo puro e máquina de estados;
- modelo Prisma para PostgreSQL;
- Docker Compose, scripts de qualidade e CI.

As telas de autenticação e os dados do dashboard ainda são demonstrativos. Auth.js, Server Actions, persistência real, Web Push, seed completo e testes E2E permanecem pendentes antes de considerar a v1 pronta.

## Stack

Next.js 16 (App Router), React 19, TypeScript estrito, Tailwind CSS 4, Prisma, PostgreSQL, Auth.js, Zod, React Hook Form, date-fns, Recharts, Vitest, Testing Library e Playwright.

## Arquitetura

```text
src/
  app/                 rotas e layouts do App Router
  components/          componentes de interface
  domain/fasting/      regras puras, tipos e máquina de estados
prisma/                modelo de dados e futuras migrations
```

As regras críticas ficam em `src/domain/fasting` e não dependem de React ou banco. A próxima etapa deve introduzir uma Data Access Layer `server-only`; cada mutação deverá validar com Zod, autenticar, conferir propriedade, executar o domínio e retornar um DTO mínimo.

## Preparação no Windows

O diretório padrão obrigatório é:

```powershell
Set-Location C:\Projetos\CoreShift
git switch feature/v1-fasting-protocol
```

Instale as dependências:

```powershell
npm install
Copy-Item .env.example .env
```

## Banco local

Com Docker Desktop disponível:

```powershell
docker compose up -d
npm run db:generate
npm run db:migrate
```

Todas as datas devem ser persistidas em UTC. A interface usa `pt-BR` e `America/Sao_Paulo` como padrões, com conversão para o fuso configurado pelo usuário.

## Execução

```powershell
npm run dev
```

Acesse `http://localhost:3000`. O dashboard demonstrativo está em `/hoje`.

## Qualidade

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

O workflow `.github/workflows/ci.yml` executa essas verificações em pull requests para `main`.

## Variáveis

```env
DATABASE_URL=
AUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Nunca salve segredos reais no repositório. Na Vercel, configure essas variáveis no ambiente do projeto e use PostgreSQL acessível pela implantação.

## Regras centrais

- Protocolos aceitam entre 10 e 16 horas de jejum.
- Um atraso oferece preservar duração, preservar rotina ou retomar no ciclo seguinte.
- Nenhum jejum é prolongado sem confirmação.
- Aderência é limitada a 100%.
- Transições inválidas são bloqueadas pela camada de domínio.
- Interrupções e correções devem permanecer auditáveis.

## Limitações e próximos passos

1. conectar Auth.js com credenciais e rate limiting;
2. implementar onboarding e casos de uso com Server Actions;
3. criar migrations e seed de desenvolvimento;
4. persistir ciclos e garantir unicidade de ciclo ativo;
5. implementar ajustes, interrupções e auditoria end-to-end;
6. conectar histórico, métricas e medições ao banco;
7. implementar central de notificações e Web Push opcional;
8. cobrir os fluxos críticos com Playwright;
9. revisar acessibilidade, segurança e responsividade;
10. preparar deploy na Vercel.

Funcionalidades futuras como calorias, reconhecimento de alimentos, IA, rede social e wearables estão deliberadamente fora do escopo da v1.
