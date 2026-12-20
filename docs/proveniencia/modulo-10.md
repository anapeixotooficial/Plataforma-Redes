# Ficha de Proveniência — Módulo 10 (`m10-arp-icmp-diagnostico`)

- **Título**: M10 — ARP, ICMP e Diagnóstico (ping e traceroute)
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 5 (ICMP, traceroute) e Cap. 6 (ARP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (ICMP e ARP) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Mensagens ICMP, ARP e ferramentas de diagnóstico | Copyright — uso restrito a consulta conceitual. |
| IETF RFC 826 (ARP) e RFC 792 (ICMP) | Especificações originais de resolução de endereço e mensagens de controle | Especificações técnicas abertas (IETF Trust). |

---

## 2. O que é Original neste Módulo
- Explicação acessível em frases curtas sobre ARP, ICMP, `ping` e `traceroute`, voltada a estudantes iniciantes e pessoas com dislexia.
- Analogias didáticas originais (chamada na sala de aula para ARP; aviso dos Correios para ICMP) e roteiro prático de diagnóstico em 3 etapas.
- Diagrama SVG inline original (`viewBox="0 0 800 280"`) do fluxo ARP Request (Broadcast) e ARP Reply (Unicast), com `role="img"`, `<title>`, `<desc>`, alto contraste e rótulos textuais explícitos.
- Exemplos sintéticos de saída de `ping` e `traceroute` criados para fins didáticos com IPs ilustrativos.
- Glossário de 7 termos e Quiz interativo de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O ARP mapeia endereços IPv4 para endereços físicos MAC na rede local usando Request em broadcast e Reply em unicast. | RFC 826; Kurose & Ross (2020), Cap. 6. |
| O ICMP transporta mensagens de erro e diagnóstico como Echo Request/Reply, Destination Unreachable e Time Exceeded. | RFC 792. |
| O `ping` mede conectividade e tempo de ida e volta (RTT) usando ICMP Echo Request e Echo Reply. | RFC 792; Forouzan (2010). |
| O `traceroute` (`tracert`) incrementa o campo TTL a partir de 1 para provocar mensagens ICMP Time Exceeded em cada roteador do caminho. | Kurose & Ross (2020), Cap. 5; RFC 792. |
| Asteriscos (`* * *`) em um salto intermediário do `traceroute` com saltos posteriores respondendo indicam filtragem de ICMP naquele roteador, não queda da rota. | Documentação operacional padrão de redes (CEPTRO.br / Kurose & Ross, 2020). |

---

## 4. Pendências para Revisão Manual
- [ ] Testar a leitura em leitor de tela dos blocos de código de exemplo (`ping` e `traceroute`) e do diagrama SVG (`svg-m10-title` e `svg-m10-desc`).
- [ ] Verificar se as linhas tracejada e contínua do diagrama SVG mantêm clareza visual em telas pequenas e modo alto contraste.
- [ ] Validar navegação por teclado no quiz interativo.
