# Beatriz de S. Caldas — Nutricionista em Manaus

Site institucional de Beatriz de S. Caldas (@biacaldasnutri), nutricionista em
Manaus (AM) — CRN7 15.349 conforme o perfil do Instagram. Nutrição
comportamental e gentil, acompanhamento online e atendimento na Clínica IDÉE.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta areia/oliva/dourado extraída das fotos e monograma BC.

## Pendência

- **WhatsApp não confirmado**: o link da bio (https://linklist.bio/nutribiacaldas)
  leva a "Acompanhamento Online" (wa.me) e "Clínica IDÉE" (bit.ly), mas o
  número exato não pôde ser confirmado na leitura pública. Todos os CTAs
  apontam para o link da bio; há um TODO em `lib/site.ts` para trocar pelo
  wa.me confirmado. Confirmar também endereço da clínica antes de divulgar.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
