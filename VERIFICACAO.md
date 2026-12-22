# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente.
- Prints do hero desktop (1440×900) e mobile (390×844) gerados e
  inspecionados (nav sem sombra/gradiente no topo).
- `scripts/verify-site.cjs` adaptado para esta profissional (foto do hero,
  Instagram @biacaldasnutri, CTAs para o link da bio, âncora #beatriz);
  requer Playwright/axe/sharp e o servidor de produção em 127.0.0.1:3000.
- Busca por identidades de profissionais anteriores sem ocorrências.

## Pendências antes de divulgar

- Confirmar o WhatsApp exato (TODO em `lib/site.ts`) e trocar os CTAs do
  link da bio pelo wa.me.
- Confirmar endereço da Clínica IDÉE, se for exibir no site.
