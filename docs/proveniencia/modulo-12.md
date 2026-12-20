# Ficha de Proveniência — Módulo 12 (`m12-roteamento-ospf-bgp`)

- **Título**: M12 — Roteamento Estático vs. Dinâmico (OSPF e BGP)
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 5 (Plano de controle, algoritmos de estado de enlace, OSPF e BGP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (Camada de rede, tabelas de roteamento e Sistemas Autônomos) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — RFC 2328 (*OSPF Version 2*, 1998) | Funcionamento do OSPF como IGP de estado de enlace | Especificação técnica aberta (IETF Trust). |
| IETF — RFC 4271 (*A Border Gateway Protocol 4 (BGP-4)*, 2006) | Roteamento entre Sistemas Autônomos, políticas e atributo AS-PATH | Especificação técnica aberta (IETF Trust). |
| NIC.br (`registro.br`) | Referência de documentação em português sobre ASNs e roteamento | Material informativo público. |

---

## 2. O que é Original neste Módulo
- Texto didático original em português simples com frases curtas voltadas à acessibilidade cognitiva e dislexia.
- Analogias inéditas (quadro de placas na rodovia; mapa de papel fixo vs. GPS com trânsito ao vivo).
- Diagrama SVG inline (`svg-m12-title` / `svg-m12-desc`) criado do zero comparando OSPF interno e BGP entre Sistemas Autônomos, com contraste AA e distinção por linha sólida/tracejada + texto.
- Glossário com 7 termos e Quiz interativo com 5 questões originais e feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A rota padrão IPv4 é representada por `0.0.0.0/0` e encaminha destinos sem entrada específica. | Kurose & Ross (2020), Cap. 4–5; Tanenbaum & Feamster (2021), Cap. 5. |
| O OSPF (RFC 2328) é um protocolo IGP de estado de enlace que calcula caminhos de menor custo com o algoritmo de Dijkstra. | IETF RFC 2328; Kurose & Ross (2020), Cap. 5. |
| O BGP-4 (RFC 4271) é o protocolo EGP padrão entre Sistemas Autônomos e usa políticas e o caminho de AS (`AS-PATH`) para evitar loops. | IETF RFC 4271; Kurose & Ross (2020), Cap. 5. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar leitura do SVG (`svg-m12-title` e `svg-m12-desc`) em leitor de tela (NVDA/VoiceOver).
- [ ] Conferir se o contraste visual dos rótulos no diagrama atende WCAG 2.2 AA em modo claro e alto contraste.
