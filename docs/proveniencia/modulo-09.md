# Ficha de Proveniência — Módulo 09 (`m09-ipv6-fundamentos`)

- **Título**: M09 — IPv6: Por que e Como Funciona
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 4 (IPv6 e transição a partir do IPv4) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 5 (Protocolo IPv6 e dual-stack) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Notação hexadecimal, abreviação e autoconfiguração | Copyright — uso restrito a consulta conceitual. |
| IETF RFC 8200 (IPv6), RFC 5952 (Representação textual), RFC 4862 (SLAAC), RFC 3849 (Prefixo de documentação `2001:db8::/32`) | Especificações técnicas oficiais do IPv6 | Especificações técnicas abertas (IETF Trust). |
| NIC.br — *IPv6.br* (`ipv6.br`) | Boas práticas didáticas em português sobre IPv6 | Portal educacional público brasileiro. |

---

## 2. O que é Original neste Módulo
- Explicação acessível em português simples, com frases curtas e uso do prefixo reservado de documentação `2001:db8::/32` (RFC 3849) nos exemplos.
- Analogias didáticas (oceano vs. piscina pequena; placa com nome da rua no SLAAC; falar dois idiomas no Dual-Stack).
- Diagrama SVG inline original (`viewBox="0 0 800 280"`) mostrando passo a passo a abreviação de `2001:0db8:0000:0000:0000:0000:0000:0001` para `2001:db8::1`, com `role="img"`, `<title>`, `<desc>` e alto contraste.
- Glossário de 7 termos e Quiz interativo de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O IPv6 usa endereços de 128 bits escritos em 8 grupos hexadecimais de 16 bits separados por `:`. | RFC 8200; RFC 4291. |
| Zeros à esquerda em cada bloco podem ser omitidos, e uma única sequência contínua de blocos zerados pode ser substituída por `::`. | RFC 5952; RFC 4291. |
| O endereço de loopback do IPv6 é `::1`. | RFC 4291. |
| O SLAAC permite autoconfiguração de endereços usando anúncios de roteador (*Router Advertisement*) e detecção de endereço duplicado (DAD). | RFC 4862. |
| Dual-Stack permite operação simultânea de IPv4 e IPv6 no mesmo host ou roteador durante a transição. | RFC 4213; Kurose & Ross (2020), Cap. 4. |

---

## 4. Pendências para Revisão Manual
- [ ] Validar como leitores de tela pronunciam `::` e `::1` no texto corrido e no diagrama SVG (`svg-m09-title` e `svg-m09-desc`).
- [ ] Conferir se o endereço completo no bloco superior do SVG não corta lateralmente em smartphones estreitos.
- [ ] Revisar navegação por teclado e contraste do quiz no build final.
