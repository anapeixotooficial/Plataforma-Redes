# Ficha de Proveniência — Módulo 16 (`m16-dns-profundidade`)

- **Título**: M16 — DNS em Profundidade: Registros e Cache
- **Status**: Criado — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 2 (DNS: registros de recursos, cache e TTL) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 7 (DNS: hierarquia, registros e resolução) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| IETF — RFC 1035 (*Domain Names — Implementation and Specification*, 1987) e RFC 3596 (AAAA) | Registros A, AAAA, CNAME, MX, TXT e campo TTL | Especificações técnicas abertas (IETF Trust). |
| IETF — RFC 7858 (*DNS over TLS*, 2016) e RFC 8484 (*DNS Queries over HTTPS*, 2018) | Padrões DoT (porta 853) e DoH (porta 443) | Especificações técnicas abertas (IETF Trust). |
| NIC.br (`registro.br`) | Referência complementar em português sobre DNS | Material informativo público. |

---

## 2. O que é Original neste Módulo
- Texto explicativo original em linguagem simples com analogia da ficha comercial na agenda e orientações práticas de diagnóstico de falhas DNS.
- Diagrama SVG inline (`svg-m16-title` / `svg-m16-desc`) criado do zero ilustrando o fluxo de cache local, TTL e consulta externa com distinção por linha sólida/tracejada + texto e contraste AA.
- Glossário com 8 termos e Quiz interativo com 5 questões originais e feedback imediato.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| Registros A (IPv4), CNAME (apelido), MX (e-mail) e TXT (texto/verificação) são definidos na RFC 1035; AAAA (IPv6) na RFC 3596. | IETF RFC 1035; IETF RFC 3596. |
| O TTL (Time To Live) define por quantos segundos uma resposta DNS pode ser mantida em cache. | IETF RFC 1035, Seção 3.2.1; Kurose & Ross (2020), Cap. 2. |
| DoT (RFC 7858) criptografa DNS via TLS na porta 853; DoH (RFC 8484) encapsula consultas DNS em HTTPS na porta 443. | IETF RFC 7858; IETF RFC 8484. |

---

## 4. Pendências para Revisão Manual
- [ ] Conferir leitura do SVG (`svg-m16-title` e `svg-m16-desc`) em leitor de tela (NVDA/VoiceOver).
- [ ] Validar contraste do texto amarelo `#ffcc00` sobre `#003366` ("Cache Local") no diagrama SVG (razão > 9:1, confirmar visualmente no tema final).
