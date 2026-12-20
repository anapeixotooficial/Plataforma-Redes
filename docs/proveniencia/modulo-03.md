# Ficha de Proveniência — Módulo 03 (`m03-meios-fisicos`)

- **Título**: M03 — Meios Físicos: Cobre, Fibra Óptica e Rádio
- **Status**: Criado (Lote 1) — pendente revisão manual em leitor de tela
- **Licença do conteúdo original**: CC BY 4.0 (`LICENSE-CONTENT.md`)

---

## 1. Fontes Consultadas e Licenças
| Fonte | Capítulos / Escopo | Situação de Direitos / Licença |
| :--- | :--- | :--- |
| TANENBAUM, A. S.; FEAMSTER, N. *Redes de Computadores*, 6ª ed., Pearson, 2021. | Cap. 2 (Camada Física: par trançado, fibra monomodo/multimodo, rádio) | Copyright — uso restrito a consulta conceitual; nenhum texto ou figura copiados. |
| FOROUZAN, B. A. *Comunicação de Dados e Redes de Computadores*, 4ª ed., McGraw-Hill, 2008. | Atenuação, ruído, EMI, crosstalk e meios de transmissão | Copyright — uso restrito a consulta conceitual. |
| KUROSE, J. F.; ROSS, K. W. *Redes de Computadores e a Internet*, 8ª ed., Pearson, 2020. | Cap. 1 (Meios físicos guiados e não guiados) | Copyright — uso restrito a consulta conceitual. |
| ANSI/TIA-568 (`tiaonline.org`) | Categorias de par trançado e limite de 100 m | Norma técnica citada como referência. |
| ITU-T G.652 (`itu.int`) | Características de fibra óptica monomodo | Recomendação internacional citada como referência. |
| W3C — *WCAG 2.2 Level AA* (`w3.org/TR/WCAG22/`) | Contraste e descrição alternativa de SVG | W3C Document License (referência normativa). |

---

## 2. O que é Original neste Módulo
- Texto didático original em português simples, estruturado em blocos curtos para leitura confortável.
- Analogias originais (estrada comum vs. estrada com barreira acústica para UTP/STP; gritar a 5 m vs. 150 m para atenuação).
- Diagrama SVG comparativo em 3 colunas (Cobre, Fibra Óptica e Rádio) desenhado do zero com rótulos textuais explícitos, `<title>` e `<desc>`.
- Glossário com 8 termos e Quiz de 5 questões com feedback explicativo.

---

## 3. Afirmações Técnicas Críticas e Fonte
| Afirmação no Módulo | Fonte de Verificação |
| :--- | :--- |
| O trançamento dos pares em cabos de cobre cancela parte da interferência eletromagnética e da diafonia (crosstalk). | Tanenbaum & Feamster (2021), Cap. 2; Forouzan (2008). |
| O limite prático padrão de um canal de par trançado Ethernet é de 100 metros; Cat5e suporta até 1 Gbps e Cat6/Cat6a até 10 Gbps (Cat6 em distâncias reduzidas). | ANSI/TIA-568; IEEE 802.3. |
| A fibra óptica transmite pulsos de luz e é imune a interferência eletromagnética (EMI). | Tanenbaum & Feamster (2021), Cap. 2. |
| Fibra monomodo (~9 µm, laser) atinge dezenas de quilômetros; multimodo (50 ou 62,5 µm) atinge centenas de metros dentro de prédios/data centers. | ITU-T G.652; Tanenbaum & Feamster (2021), Cap. 2. |
| Atenuação é a perda gradual da intensidade do sinal com a distância, afetando sinais elétricos, ópticos e de rádio. | Forouzan (2008); Tanenbaum & Feamster (2021), Cap. 2. |

---

## 4. Pendências para Revisão Manual da Autora
- [ ] Conferir leitura em voz alta do SVG comparativo (`#svg-m03-title` e `#svg-m03-desc`) em leitor de tela.
- [ ] Avaliar se deseja incluir, em versão futura, exemplos de conectores físicos (RJ-45, SC/LC) com descrição acessível.
- [ ] Verificar contraste das três colunas do SVG em telas pequenas (mobile).
