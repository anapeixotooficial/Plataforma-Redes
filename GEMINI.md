# GEMINI.md — Regras Permanentes do Projeto

Estas diretrizes são obrigatórias para qualquer sessão de trabalho neste repositório:

1. **Controle de versão obrigatório**: sempre que houver alteração ou correção no repositório, realizar commit descritivo (Conventional Commits: o que mudou + motivo) e atualizar `CHANGELOG.md` (SemVer).
2. **Nota curta após ações no Git**: ao final de cada ação no Git, emitir uma nota curta (2 a 4 linhas) explicando o que foi feito e por quê, sem expor dados pessoais, caminhos locais ou credenciais.
3. **Direitos autorais estritos**: livros e PDFs com copyright nunca entram no repositório (mantidos fora do Git via `.gitignore`). Explicar com palavras e exemplos próprios; criar SVGs do zero; preencher `docs/proveniencia/modulo-XX.md` para todo módulo.
4. **Padrão de acessibilidade WCAG 2.2 Nível AA**: todo módulo novo segue a estrutura e os critérios de acessibilidade do Módulo 1 (contraste adequado, navegação completa por teclado/Tab, suporte a dislexia, `aria-live="polite"`, sem depender apenas de cor) e passa pela auditoria automatizada (`axe-core`) + checklist manual.
5. **Rigor factual**: em caso de dúvida técnica, de fonte, edição, capítulo ou ISBN, sinalizar explicitamente a incerteza em vez de inventar.
6. **Privacidade e aprovação prévia**: nunca incluir dados pessoais, caminhos locais ou credenciais em arquivos, commits, PRs ou changelog; sempre mostrar o diff e aguardar aprovação antes de qualquer `git push` ou ação destrutiva.
