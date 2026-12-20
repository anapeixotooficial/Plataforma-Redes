# Conformidade de Acessibilidade — WCAG 2.2 Nível AA

A **Plataforma de Letramento em Redes** adota como meta a conformidade com as **Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2 Nível AA**, com atenção adicional à legibilidade para pessoas com **dislexia**, usuários de **navegação exclusiva por teclado** e **leitores de tela** (NVDA, VoiceOver, TalkBack).

---

## 1. Verificação Automatizada (`axe-core`)

O comando `npm run test:wcag` (executado localmente e via GitHub Actions em todo Pull Request) abre cada página HTML em navegador real headless e aplica o motor **`axe-core`** com as tags:
- `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`

### O que o teste automatizado COBRE
- Estrutura de landmarks ARIA (`banner`, `navigation`, `main`, `contentinfo`) e idioma da página (`lang="pt-BR"`).
- Contraste de cores real computado no navegador (texto normal >= 4.5:1; texto grande >= 3.0:1).
- Presença de texto alternativo (`alt`, `aria-label`, `role="img"` + `<title>`) em imagens e SVGs.
- Associação correta de rótulos (`<label for>`, `<fieldset>`/`<legend>`) em formulários e quizzes.
- Hierarquia básica de títulos, IDs duplicados e nomes acessíveis em links e botões.

### O que o teste automatizado NÃO COBRE (exige revisão manual)
Testes automatizados detectam, em média, apenas parte das barreiras reais de acessibilidade. O `axe-core` **não consegue avaliar**:
1. **Qualidade pedagógica e clareza do texto alternativo**: ele verifica se existe `alt`/`aria-label`, mas não se a descrição realmente explica o diagrama para quem não o vê.
2. **Ordem lógica de foco e armadilhas sutis de teclado**: se o foco vai para o lugar certo após abrir/fechar feedback ou reiniciar o quiz.
3. **Experiência real em leitores de tela**: entonação, anúncios duplicados, leitura natural de `aria-live="polite"` e siglas técnicas (ex.: `TCP/IP`, `DNS`).
4. **Dependência exclusiva de cor em diagramas**: se uma pessoa daltônica entende o diagrama sem depender das cores.
5. **Conforto cognitivo e dislexia**: frases curtas, ausência de blocos densos de texto, vocabulário explicado no glossário e espaçamento visual confortável.
6. **Critérios novos da WCAG 2.2 ligados a interação humana**: aparência real de foco não obscurecido (*Focus Not Obscured*, 2.4.11) e tamanho confortável de alvos tocáveis (*Target Size*, 2.5.8).

---

## 2. Checklist Manual Obrigatória (por módulo)

Antes de considerar qualquer módulo concluído, a autora deve validar manualmente:

### A. Teclado (sem usar o mouse)
- [ ] Pressionar `Tab` logo ao carregar exibe o link **"Pular para conteúdo principal"** e `Enter` move o foco para `<main>`.
- [ ] Todos os links, opções de rádio do quiz e botões são alcançáveis via `Tab` / `Shift+Tab` e acionáveis via `Enter` / `Espaço`.
- [ ] O indicador de foco visível tem alto contraste em todos os estados (`:focus` / `:focus-visible`) e nunca fica escondido atrás de outro elemento (WCAG 2.4.11).
- [ ] Não existe nenhuma "armadilha de teclado" (*keyboard trap*).

### B. Leitor de Tela (NVDA / VoiceOver)
- [ ] Landmarks (`header`, `nav`, `main`, `footer`) e hierarquia de títulos (`h1` -> `h2` -> `h3`) permitem navegar por atalhos.
- [ ] Cada diagrama SVG é anunciado com descrição compreensível (`role="img"`, `<title>`, `<desc>`).
- [ ] Ao verificar uma resposta no quiz, o feedback é anunciado automaticamente via `aria-live="polite"` sem interromper bruscamente e sem abrir `alert()` nativo.

### C. Dislexia e Acessibilidade Cognitiva
- [ ] Frases curtas e diretas, parágrafos limitados a ~80 caracteres de largura (`max-width: 80ch`).
- [ ] Entrelinha >= `1.6`–`1.8` (`line-height`) e espaçamento entre letras (`letter-spacing`) confortável, sem texto justificado.
- [ ] Termos técnicos novos explicados na primeira ocorrência e reunidos na seção **Glossário**.

### D. Contraste e Independência de Cor
- [ ] Nenhum estado `:hover` ou `:focus` reduz o contraste abaixo de 4.5:1 (texto) ou 3:1 (componentes gráficos).
- [ ] Feedbacks de acerto/erro e diagramas usam ícones/rótulos textuais (`✓`, `✗`, legendas) além da cor.
