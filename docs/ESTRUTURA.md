# Estrutura do Projeto — Arquitetura B (Eleventy)

A **Plataforma de Letramento em Redes** utiliza o gerador estático **Eleventy (11ty)** para separar completamente **layout/acessibilidade** de **conteúdo educacional**, gerando HTML estático puro em `_site/` (100% compatível com GitHub Pages e sem backend).

```text
Plataforma-Redes/
├── .eleventy.js                   # Configuração do Eleventy (coleção ordenada de módulos)
├── .github/workflows/wcag-ci.yml  # CI: build Eleventy + auditoria WCAG 2.2 AA (axe-core)
├── package.json                   # Scripts: build, dev, test:wcag
├── LICENSE / LICENSE-CONTENT.md   # Apache-2.0 (código) + CC BY 4.0 (conteúdo)
├── CREDITS.md / AI-DISCLOSURE.md  # Atribuições e transparência de IA
├── CHANGELOG.md / GEMINI.md       # Versionamento SemVer e regras permanentes
├── scripts/
│   └── audit-wcag.mjs             # Auditoria automática WCAG 2.2 AA em _site/
├── docs/
│   ├── ESTRUTURA.md               # Este arquivo
│   ├── GUIA-DESENVOLVIMENTO.md    # Passo a passo para criar novos módulos
│   ├── WCAG-COMPLIANCE.md         # Cobertura automática + checklist manual
│   ├── referencias.md             # Bibliografia completa da plataforma
│   └── proveniencia/              # Fichas obrigatórias modulo-XX.md
└── src/
    ├── index.njk                  # Página inicial (lista automática de módulos)
    ├── _includes/
    │   ├── layouts/
    │   │   ├── base.njk           # Layout único acessível (skip-link, header, nav, footer)
    │   │   └── module.njk         # Layout padrão de módulo (texto + glossário + quiz + refs)
    │   └── partials/
    │       ├── glossary.njk       # Componente único de glossário (<dl>)
    │       └── quiz.njk           # Componente único de quiz acessível (fieldset/aria-live)
    ├── assets/
    │   ├── css/
    │   │   ├── base.css           # Estilos globais WCAG 2.2 AA
    │   │   └── module.css         # Tipografia para dislexia, cards, SVG e quiz
    │   └── js/
    │       └── quiz.js            # Lógica única do quiz (sem alert(), sem event.target)
    └── modules/
        └── m01-fundamentos-redes/
            ├── index.md           # Conteúdo didático + diagrama SVG inline
            └── m01-fundamentos-redes.11tydata.json  # Glossário, Quiz e Referências
```
