# Guia de Desenvolvimento — Como Criar um Novo Módulo

Com a **Arquitetura B (Eleventy)**, criar um módulo novo não exige duplicar HTML de cabeçalho, rodapé, CSS nem JavaScript de quiz.

## Passo a Passo

1. **Crie uma branch** para o módulo ou lote (ex.: `feat/lote-1-m02-a-m06`).
2. **Crie a pasta do módulo** em `src/modules/mXX-slug-do-modulo/` com dois arquivos:
   - `index.md`: frontmatter (`layout: layouts/module.njk`, `order`, `moduleId`, `title`, `subtitle`, `summary`, `description`, `navLinks`) + seções didáticas em Markdown (`<section id="section-1">`...) + pelo menos 1 diagrama SVG próprio com `role="img"`, `<title>` e `<desc>`.
   - `mXX-slug-do-modulo.11tydata.json`: JSON contendo `glossary` (array de `{ term, definition }`), `quiz` (5 questões com `{ question, options, feedback }`) e `references` (`books`, `standards`, `online`).
3. **Preencha a ficha de proveniência obrigatória** em `docs/proveniencia/modulo-XX.md`.
4. **Compile e valide acessibilidade WCAG 2.2 AA**:
   ```bash
   npm run build
   npm run test:wcag
   ```
5. **Execute a checklist manual** de `docs/WCAG-COMPLIANCE.md` (Tab, leitor de tela, dislexia, contraste).
6. **Atualize `CHANGELOG.md`** e faça commit no padrão Conventional Commits antes de abrir o PR.
