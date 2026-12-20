# Ficha de Proveniência — Módulo 11 (`m11-nat-dhcp`)

- **Título**: M11 — NAT e DHCP: Como Sua Casa Conecta à Internet
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 4 (DHCP e NAT) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (DHCP e tradução de endereços NAT) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Mensagens DHCP (DORA) e tabelas NAPT | Copyright — uso restrito a consulta conceitual. |
| IETF RFC 2131 (DHCP), RFC 3022 (Traditional NAT / NAPT), RFC 6598 (CGNAT `100.64.0.0/10`), RFC 5737 (IP público de documentação `203.0.113.0/24`) | Especificações técnicas oficiais e blocos reservados para exemplos | Especificações técnicas abertas (IETF Trust). |

---

## 2. O que é Original neste Módulo
- Explicação acessível em português simples integrando DHCP e NAT/PAT no cotidiano de uma rede doméstica, com frases curtas e amigáveis para pessoas com dislexia.
- Analogias didáticas originais (recepcionista de hotel para DHCP/Lease; telefonista de empresa com ramais para NAT/PAT).
- Diagrama SVG inline original (`viewBox="0 0 800 280"`) ilustrando a tradução NAT/PAT usando o endereço público reservado para documentação `203.0.113.5` (RFC 5737), com `role="img"`, `<title>`, `<desc>` e alto contraste.
- Glossário de 7 termos e Quiz interativo de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O DHCP opera em 4 etapas (Discover, Offer, Request, Acknowledge — DORA) para conceder IP temporário (*lease*), máscara, gateway e DNS. | RFC 2131; Kurose & Ross (2020), Cap. 4. |
| O NAT/PAT (NAPT) traduz múltiplos endereços IP privados internos para um único IP público distinguindo as sessões por números de porta. | RFC 3022; Kurose & Ross (2020), Cap. 4. |
| O CGNAT utilizado por operadoras emprega o espaço de endereços compartilhado `100.64.0.0/10`. | RFC 6598. |
| O endereço `203.0.113.5` pertence ao bloco `203.0.113.0/24` (TEST-NET-3), reservado para documentação e exemplos didáticos. | RFC 5737. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar a leitura em leitor de tela do diagrama SVG (`svg-m11-title` e `svg-m11-desc`) e das setas da tabela NAT.
- [ ] Conferir se o texto da tabela interna do roteador no SVG mantém boa legibilidade em telas pequenas.
- [ ] Testar o quiz interativo usando apenas teclado no build final do Eleventy.
