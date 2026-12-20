# Ficha de Proveniência — Módulo 14 (`m14-udp-tempo-real`)

- **Título**: M14 — UDP e Comunicação em Tempo Real
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 3 (Transporte sem conexão — UDP e estrutura de datagrama) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 6 (UDP, multimídia em tempo real e comparação com TCP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — RFC 768 (*User Datagram Protocol*, 1980) | Estrutura de cabeçalho de 8 bytes e semântica sem conexão do UDP | Especificação técnica aberta (IETF Trust). |
| IETF — RFC 9000 (*QUIC: A UDP-Based Multiplexed and Secure Transport*, 2021) | Contexto moderno do uso de UDP no QUIC/HTTP/3 | Especificação técnica aberta (IETF Trust). |

---

## 2. O que é Original neste Módulo
- Texto didático original em linguagem simples com analogias (cartão-postal / rádio ao vivo) voltado a iniciantes e pessoas com dislexia.
- Diagrama SVG inline (`svg-m14-title` / `svg-m14-desc`) comparando TCP vs. UDP em dois painéis com alto contraste e rótulos explícitos.
- Glossário com 7 termos e Quiz interativo com 5 questões originais e feedback imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O cabeçalho UDP tem exatamente 8 bytes divididos em 4 campos de 2 bytes (porta de origem, porta de destino, tamanho e checksum). | IETF RFC 768. |
| O cabeçalho mínimo do TCP tem 20 bytes (sem opções). | IETF RFC 9293. |
| Chamadas de voz/vídeo, jogos online e consultas DNS utilizam UDP para reduzir latência e evitar bloqueios por retransmissão. | Kurose & Ross (2020), Cap. 3; Tanenbaum & Feamster (2021), Cap. 6. |
| O protocolo QUIC (usado no HTTP/3) roda sobre UDP oferecendo confiabilidade e criptografia na camada superior. | IETF RFC 9000. |

---

## 4. Pendências para Revisão Manual
- [ ] Conferir leitura do SVG (`svg-m14-title` e `svg-m14-desc`) em leitor de tela (NVDA/VoiceOver).
- [ ] Validar o contraste dos painéis azul e amarelo no diagrama em diferentes níveis de zoom (200%).
