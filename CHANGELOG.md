# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo, seguindo [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [Versionamento Semântico (SemVer)](https://semver.org/lang/pt-BR/).

## [Unreleased]

### Changed
- **Arquitetura B (Eleventy)**: migração para gerador estático `@11ty/eleventy` com layout único acessível (`base.njk`, `module.njk`), componente único de quiz e glossário (`quiz.njk`, `glossary.njk`, `quiz.js`), conteúdo do M01 separado em Markdown + JSON e remoção de arquivos vazios legados (`components/`, `utils/`).
- Documentação arquitetural preenchida em `docs/ESTRUTURA.md` e `docs/GUIA-DESENVOLVIMENTO.md`; CI atualizado para compilar `_site/` antes da auditoria `axe-core`.

### Fixed
- **M01 — Rigor factual**: substituída a estatística não verificada ("32% dos sites brasileiros") por dados verificáveis da Pesquisa de Acessibilidade de Sites Brasileiros (BigDataCorp & Movimento Web para Todos: menos de 3% sem barreiras nos testes automatizados).
- **M01 — Acessibilidade do Quiz**: adicionado `aria-live="polite"` + `aria-atomic="true"` nos feedbacks e resultado, removidos `alert()` nativo e `event.target` implícito, com gestão de foco no resultado/reinício.
- **M01 — Diagrama SVG**: adicionados `role="img"`, `<title>`, `<desc>` e legenda independente de cor.
- **Página inicial (`styles.css`)**: corrigido contraste de `:hover`/`:focus` nos links de `.module-card` para alto contraste (`#003366` sobre `#ffcc00`) com foco visível.

### Added
- **M01 — Glossário**: adicionada seção `#glossary` com definições simples dos 8 termos centrais do módulo e link no menu de navegação.
- Arquivos legais e de governança: `LICENSE` (Apache-2.0), `LICENSE-CONTENT.md` (CC BY 4.0), `CREDITS.md`, `AI-DISCLOSURE.md` e `GEMINI.md`.
- Esqueleto bibliográfico em `docs/referencias.md` e política de conformidade em `docs/WCAG-COMPLIANCE.md` (WCAG 2.2 Nível AA + checklist manual).
- Verificação automatizada de acessibilidade com `axe-core` (`scripts/audit-wcag.mjs`) e workflow de GitHub Actions (`.github/workflows/wcag-ci.yml`).
- Proteção no `.gitignore` para manter pastas locais de referências e PDFs fora do versionamento.

## [0.1.0] - 2026-06-08

### Added
- Estrutura inicial da plataforma e página principal (`index.html`, `styles.css`).
- Módulo 01 (`m01-fundamentos-redes`): conteúdo introdutório sobre Internet, modelo TCP/IP, fluxo de pacotes com diagrama SVG, DNS/roteamento e quiz interativo acessível.
