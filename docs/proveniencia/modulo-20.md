# Ficha de Proveniência — Módulo 20 (`m20-qos-qualidade-servico`)

- **Título**: M20 — Qualidade de Serviço (QoS): Latência, Jitter e Perda
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Qualidade de serviço, atraso, jitter, filas prioritárias e DiffServ | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (QoS, controle de congestionamento, filas e DiffServ) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF RFC 2474 (DS Field / DSCP) e RFC 3246 (Expedited Forwarding PHB) | Campo DSCP de 6 bits e tratamento EF para baixa latência | Especificações técnicas abertas (IETF Trust). |
| ITU-T Recommendation G.114 (*One-way transmission time*) | Limite de referência de 150 ms de latência unidirecional para voz interativa | Recomendação técnica internacional (referência normativa). |

---

## 2. O que é Original neste Módulo
- Texto explicativo acessível em pt-BR, com foco prático em chamadas de voz (VoIP) e sistemas de caixa/PDV.
- Analogia do pedágio de pista única (FIFO) com ambulância presa atrás de caminhões vs. faixas exclusivas de prioridade (QoS).
- Diagrama SVG inline (`svg-m20`) criado do zero comparando fila única FIFO e classificação DSCP com filas LLQ + CBWFQ + Best Effort, com alto contraste e rótulos textuais explícitos.
- Glossário de 8 termos e Quiz interativo de 5 questões com feedback imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| A recomendação ITU-T G.114 estabelece 150 ms como limite prático recomendado de latência unidirecional para comunicação de voz interativa de boa qualidade. | ITU-T G.114 (2003). |
| Filas FIFO não diferenciam prioridade e sofrem aumento de atraso e tail drop durante congestionamentos. | Kurose & Ross (2020); Tanenbaum & Feamster (2021), Cap. 5. |
| LLQ combina fila de prioridade estrita (com policiamento) para voz sobre CBWFQ para garantia de banda por classe. | Documentação técnica de engenharia de tráfego QoS; Kurose & Ross (2020). |
| O campo DSCP possui 6 bits no cabeçalho IP (RFC 2474), sendo EF (DSCP 46, RFC 3246) usado para tráfego de baixa latência. | RFC 2474 e RFC 3246. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura em voz alta do diagrama `svg-m20` em leitor de tela (NVDA/VoiceOver).
- [ ] Conferir se a distinção entre latência unidirecional e RTT está clara para alunos iniciantes.
