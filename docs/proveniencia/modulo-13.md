# Ficha de Proveniência — Módulo 13 (`m13-portas-tcp-handshake`)

- **Título**: M13 — Portas, Sockets, TCP e Handshake
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 3 (Multiplexação/demultiplexação, sockets, TCP, handshake e controle de fluxo) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 6 (Camada de transporte, portas e protocolo TCP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — RFC 9293 (*Transmission Control Protocol (TCP)*, 2022) | Three-Way Handshake (SYN, SYN-ACK, ACK), números de sequência, janela e retransmissão | Especificação técnica aberta (IETF Trust). |
| IANA — *Service Name and Transport Protocol Port Number Registry* | Padronização das portas 22 (SSH), 53 (DNS), 80 (HTTP) e 443 (HTTPS) | Registro público oficial. |

---

## 2. O que é Original neste Módulo
- Explicação acessível em português simples com analogias didáticas (prédio/apartamento; telefonema de 3 passos; ditar texto no caderno).
- Diagrama SVG inline (`svg-m13-title` / `svg-m13-desc`) do Three-Way Handshake feito do zero com setas distintas (linha sólida vs. tracejada), rótulos explícitos e alto contraste.
- Glossário de 7 termos e Quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Portas lógicas variam de 0 a 65535; portas bem conhecidas vão de 0 a 1023 (22 SSH, 53 DNS, 80 HTTP, 443 HTTPS). | IANA Port Registry; Kurose & Ross (2020), Cap. 3. |
| Um socket é definido pela combinação de endereço IP e número de porta. | Kurose & Ross (2020), Cap. 2–3. |
| O TCP (RFC 9293) estabelece conexões com Three-Way Handshake (SYN, SYN-ACK, ACK) e garante entrega com sequência, ACK, retransmissão e janela de controle de fluxo. | IETF RFC 9293. |

---

## 4. Pendências para Revisão Manual
- [ ] Testar a leitura do diagrama SVG (`svg-m13-title` e `svg-m13-desc`) com NVDA/VoiceOver.
- [ ] Verificar contraste e legibilidade das etiquetas do diagrama em telas pequenas (mobile).
