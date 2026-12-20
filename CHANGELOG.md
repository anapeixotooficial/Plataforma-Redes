# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo, seguindo [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e [Versionamento Semântico (SemVer)](https://semver.org/lang/pt-BR/).

## [Unreleased]

### Added
- Arquivos legais e de governança: `LICENSE` (Apache-2.0), `LICENSE-CONTENT.md` (CC BY 4.0), `CREDITS.md`, `AI-DISCLOSURE.md` e `GEMINI.md`.
- Esqueleto bibliográfico em `docs/referencias.md` e política de conformidade em `docs/WCAG-COMPLIANCE.md` (WCAG 2.2 Nível AA + checklist manual).
- Verificação automatizada de acessibilidade com `axe-core` (`scripts/audit-wcag.mjs`) e workflow de GitHub Actions (`.github/workflows/wcag-ci.yml`).
- Proteção no `.gitignore` para manter pastas locais de referências e PDFs fora do versionamento.

## [0.1.0] - 2026-06-08

### Added
- Estrutura inicial da plataforma e página principal (`index.html`, `styles.css`).
- Módulo 01 (`m01-fundamentos-redes`): conteúdo introdutório sobre Internet, modelo TCP/IP, fluxo de pacotes com diagrama SVG, DNS/roteamento e quiz interativo acessível.
