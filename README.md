# Plataforma de Letramento em Redes de Computadores

> Plataforma aberta, gratuita e acessível (**WCAG 2.2 Nível AA**) para ensino de Redes de Computadores e Segurança da Informação — projetada com linguagem clara, suporte a pessoas com dislexia, navegação completa por teclado e leitores de tela.

- **Site online (GitHub Pages):** https://anapeixotooficial.github.io/Plataforma-Redes/
- **Módulos disponíveis:** **30 módulos** completos (do básico ao avançado), cada um com 4 seções didáticas, diagrama SVG próprio acessível, glossário, quiz interativo de 5 questões (`aria-live="polite"`) e ficha de proveniência (`docs/proveniencia/modulo-XX.md`).
- **Licenças:** Código sob **Apache-2.0** (`LICENSE`) · Conteúdo educacional sob **CC BY 4.0** (`LICENSE-CONTENT.md`).

## Como rodar localmente

```bash
npm install
npm run build
npm run test:wcag
npm run dev
```

Acesse `http://localhost:4173/`.

## Documentação e Governança
- [`docs/ESTRUTURA.md`](docs/ESTRUTURA.md) — Arquitetura Eleventy (layout único + Markdown/JSON)
- [`docs/GUIA-DESENVOLVIMENTO.md`](docs/GUIA-DESENVOLVIMENTO.md) — Como criar e validar novos módulos
- [`docs/WCAG-COMPLIANCE.md`](docs/WCAG-COMPLIANCE.md) — Cobertura `axe-core` WCAG 2.2 AA e checklist manual
- [`docs/referencias.md`](docs/referencias.md) — Base bibliográfica completa (RFCs, W3C, ABNT, livros-texto)
- [`docs/proveniencia/`](docs/proveniencia/) — Fichas individuais de proveniência (`modulo-01.md` a `modulo-30.md`)
- [`AI-DISCLOSURE.md`](AI-DISCLOSURE.md) · [`CREDITS.md`](CREDITS.md) · [`CHANGELOG.md`](CHANGELOG.md)
