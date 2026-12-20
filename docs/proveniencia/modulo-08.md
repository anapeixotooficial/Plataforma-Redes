# Ficha de Proveniência — Módulo 08 (`m08-subredes-cidr`)

- **Título**: M08 — Sub-redes e Máscaras CIDR
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 4 (Sub-redes e endereçamento CIDR) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (Sub-redes, máscaras e CIDR) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Divisão de redes, endereço de rede e broadcast | Copyright — uso restrito a consulta conceitual. |
| IETF RFC 4632 (CIDR) e RFC 950 (Subnetting) | Especificação da notação `/prefixo` e regras de sub-redes | Especificações técnicas abertas (IETF Trust). |

---

## 2. O que é Original neste Módulo
- Explicação intuitiva sem notação matemática intimidadora, com frases curtas e linguagem amigável para iniciantes e pessoas com dislexia.
- Analogia didática de rua/bairro (parte de rede) vs. número da casa (parte de host) e cenário prático de divisão de rede escolar (Professores vs. Alunos).
- Diagrama SVG inline original (`viewBox="0 0 800 280"`) ilustrando a divisão de um `/24` em dois `/25`, com `role="img"`, `<title>`, `<desc>` e alto contraste.
- Glossário de 7 termos e Quiz interativo de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A notação CIDR indica, após a barra, a quantidade de bits dedicados ao prefixo de rede. | RFC 4632; Kurose & Ross (2020), Cap. 4. |
| Um prefixo `/24` possui 256 endereços totais e 254 hosts utilizáveis; `/25` possui 128 totais e 126 utilizáveis; `/30` possui 4 totais e 2 utilizáveis. | RFC 4632; RFC 950; cálculo binário padrão de 2^(32-prefixo) - 2. |
| Em sub-redes IPv4 padrão, o primeiro endereço identifica a rede e o último é o endereço de broadcast. | RFC 950; Forouzan (2010). |
| Cada incremento de +1 no prefixo CIDR dobra o número de sub-redes e reduz pela metade o número de endereços em cada sub-rede. | RFC 4632; Tanenbaum & Feamster (2021), Cap. 5. |

---

## 4. Pendências para Revisão Manual
- [ ] Testar a leitura do diagrama SVG (`svg-m08-title` e `svg-m08-desc`) em leitor de tela (NVDA ou VoiceOver).
- [ ] Verificar contraste e legibilidade dos blocos da Sub-rede A e Sub-rede B no modo alto contraste da plataforma.
- [ ] Confirmar navegação por teclado nas opções do quiz.
