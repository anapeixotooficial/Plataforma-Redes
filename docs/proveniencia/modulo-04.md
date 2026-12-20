# Ficha de Proveniência — Módulo 04 (`m04-modelo-osi-tcpip`)

- **Título**: M04 — Modelo OSI vs. Modelo TCP/IP
- **Status**: Criado (Lote 1) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 1 (Modelos de referência OSI e TCP/IP e comparação crítica) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 1 (Camadas de protocolos e modelos de serviço) | Copyright — uso restrito a consulta conceitual. |
| FOROUZAN, B. A.; FEGAN, S. C. *Protocolo TCP/IP*, 3ª ed., AMGH, 2010. | Mapeamento OSI vs. TCP/IP | Copyright — uso restrito a consulta conceitual. |
| ISO/IEC 7498-1 (`iso.org`) | Definição normativa das 7 camadas do Modelo OSI | Norma internacional citada como referência. |
| IETF RFC 1122 (`rfc-editor.org/rfc/rfc1122`) | Arquitetura de 4 camadas TCP/IP | Especificação técnica aberta (IETF Trust). |
| W3C — *WCAG 2.2 Level AA* (`w3.org/TR/WCAG22/`) | Contraste, hierarquia de títulos e acessibilidade SVG | W3C Document License (referência normativa). |

---

## 2. O que é Original neste Módulo
- Explicação autoral em linguagem simples e frases curtas sobre modularidade em camadas.
- Analogia didática original da construção de uma casa (pedreiro, eletricista, pintor) e roteiro prático de diagnóstico de baixo para cima (Camada 1 a Camada 7).
- Diagrama SVG comparativo lado a lado (7 camadas OSI vs. 4 camadas TCP/IP) criado do zero, com numeração explícita, contraste AA/AAA, `<title>` e `<desc>`.
- Glossário com 8 termos e Quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O Modelo OSI possui 7 camadas (Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação) padronizadas pela ISO. | ISO/IEC 7498-1; Tanenbaum & Feamster (2021), Cap. 1. |
| O Modelo TCP/IP possui 4 camadas (Acesso à Rede/Enlace+Física, Internet, Transporte e Aplicação), agrupando Sessão, Apresentação e Aplicação em uma só camada. | RFC 1122; Forouzan & Fegan (2010). |
| A Camada 3 (Rede) do OSI corresponde à Camada Internet do TCP/IP (IP e roteamento). | RFC 1122; Tanenbaum & Feamster (2021), Cap. 1. |
| O diagnóstico em camadas (abordagem bottom-up da Camada 1 à 7) permite isolar rapidamente falhas físicas, de enlace, de IP ou de aplicação. | Prática consolidada de engenharia de redes; Tanenbaum & Feamster (2021). |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura em voz alta do diagrama SVG (`#svg-m04-title` e `#svg-m04-desc`) em leitor de tela.
- [ ] Validar se a explicação sobre a diferença entre os modelos (didático vs. prático) ficou clara sem gerar confusão com o M01 (onde apresentamos apenas o TCP/IP).
- [ ] Verificar legibilidade das 7 faixas do SVG em telas menores.
