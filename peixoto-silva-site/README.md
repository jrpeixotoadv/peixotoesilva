# Peixoto e Silva — Website

Projeto completo em React + TypeScript + Vite + Tailwind, pronto para desenvolvimento local e publicação em hosting estático.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

O build será gerado na pasta `dist/`.

## Publicação

### Vercel
- Suba este projeto para um repositório Git.
- Importe o repositório na Vercel.
- O arquivo `vercel.json` já está incluído para tratar as rotas internas do React Router.

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- O arquivo `public/_redirects` já está incluído para tratar as rotas internas.

## Ajustes que ainda vale personalizar

Antes de publicar em domínio final, revise:
- telefone no rodapé e na página de contato;
- e-mail de contato;
- textos da política de privacidade com os dados operacionais reais do site;
- integração real dos formulários com WhatsApp, e-mail marketing, CRM ou automação;
- SEO técnico (favicon, OG image, analytics, Search Console, metadados por página).

## Estrutura principal

- `src/App.tsx` — páginas e rotas do site
- `src/components/ui` — componentes reutilizáveis da interface
- `src/index.css` — estilos globais
- `vercel.json` — rewrite para SPA na Vercel
- `public/_redirects` — rewrite para SPA na Netlify

## Observação

Os formulários estão prontos visualmente, mas ainda sem backend. Se quiser envio real, você pode integrar com Formspree, Resend, Web3Forms, Zapier, Make, HubSpot ou outro serviço.
